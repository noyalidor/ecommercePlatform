import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { DataSource } from 'typeorm';

process.env.JWT_SECRET = process.env.JWT_SECRET || 'e2e-test-secret';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { AppModule } = require('./../src/app.module');
jest.setTimeout(30000);

describe('Bookstore Full-Flow (e2e)', () => {
  let app: INestApplication<App>;
  let dataSource: DataSource;

  const testEmail = `e2e_user_${Date.now()}@example.com`;
  const testPassword = 'TestPassword123!';
  let accessToken: string;
  let testUserId: number;
  let sampleBookId: number;
  let sampleBookPrice: number;
  let createdOrderId: number;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    );
    await app.init();
    dataSource = app.get(DataSource);
  });

  afterAll(async () => {
    if (dataSource?.isInitialized && testUserId) {
      const schema = process.env.SCHEMA?.trim() || 'bookstore';
      await dataSource.query(
        `DELETE FROM "${schema}"."orders" WHERE costumer_id = $1`,
        [testUserId],
      );
      await dataSource.query(
        `DELETE FROM "${schema}"."addresses" WHERE user_id = $1`,
        [testUserId],
      );
      await dataSource.query(
        `DELETE FROM "${schema}"."users" WHERE id = $1`,
        [testUserId],
      );
    }
    await app?.close();
  });

  describe('Catalog browsing', () => {
    it('GET /books returns catalog books', async () => {
      const res = await request(app.getHttpServer()).get('/books').expect(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
      sampleBookId = res.body[0].id;
      sampleBookPrice = Number(res.body[0].price);
    });

    it('GET /categories returns categories', async () => {
      const res = await request(app.getHttpServer())
        .get('/categories')
        .expect(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    });

    it('GET /genres returns genres', async () => {
      const res = await request(app.getHttpServer()).get('/genres').expect(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    });
  });

  describe('Authentication & Authorization', () => {
    it('rejects unauthenticated access to protected routes', async () => {
      await request(app.getHttpServer()).get('/cart').expect(401);
      await request(app.getHttpServer()).get('/orders').expect(401);
    });

    it('POST /users registers a new user and rejects duplicate emails', async () => {
      const payload = {
        firstName: 'E2E',
        lastName: 'Tester',
        email: testEmail,
        password: testPassword,
      };
      const res = await request(app.getHttpServer())
        .post('/users')
        .send(payload)
        .expect(201);

      expect(res.body.email).toBe(testEmail);
      testUserId = res.body.id;

      await request(app.getHttpServer())
        .post('/users')
        .send(payload)
        .expect(409);
    });

    it('POST /auth/login rejects wrong password and succeeds with valid credentials', async () => {
      await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: testEmail, password: 'WrongPassword!' })
        .expect(401);

      const res = await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: testEmail, password: testPassword })
        .expect(200);

      expect(res.body.access_token).toBeDefined();
      expect(res.body.user.email).toBe(testEmail);
      accessToken = res.body.access_token;
    });

    it('GET /auth/profile returns authenticated user and blocks admin endpoints for regular users', async () => {
      const profile = await request(app.getHttpServer())
        .get('/auth/profile')
        .set('Cookie', `_auth=${accessToken}`)
        .expect(200);

      expect(profile.body.username).toBe(testEmail);

      await request(app.getHttpServer())
        .get('/orders/admin')
        .set('Cookie', `_auth=${accessToken}`)
        .expect(403);
    });
  });

  describe('Cart -> Checkout -> Orders full flow', () => {
    it('adds a book to cart and retrieves it', async () => {
      await request(app.getHttpServer())
        .post('/cart')
        .set('Cookie', `_auth=${accessToken}`)
        .send({ bookId: sampleBookId, quantity: 2 })
        .expect(201);

      const cartRes = await request(app.getHttpServer())
        .get('/cart')
        .set('Cookie', `_auth=${accessToken}`)
        .expect(200);

      expect(cartRes.body.some((item: any) => item.bookId === sampleBookId && item.quantity === 2)).toBe(true);
    });

    it('creates an order from the cart items and returns it in user orders', async () => {
      const orderRes = await request(app.getHttpServer())
        .post('/orders')
        .set('Cookie', `_auth=${accessToken}`)
        .send({
          address: {
            street: 'Herzl 10',
            city: 'Tel Aviv',
            zipCode: 61000,
            country: 'Israel',
          },
          phoneNumber: '0501234567',
          total: sampleBookPrice * 2,
          deliveryMethod: 'shipping',
          paymentMethod: 'credit_card',
          orderItems: [{ bookId: sampleBookId, quantity: 2, price: sampleBookPrice }],
        })
        .expect(201);

      createdOrderId = orderRes.body.id;
      expect(Number(orderRes.body.total)).toBeCloseTo(sampleBookPrice * 2, 2);
      expect(orderRes.body.status).toBe('Pending');

      const ordersRes = await request(app.getHttpServer())
        .get('/orders')
        .set('Cookie', `_auth=${accessToken}`)
        .expect(200);

      expect(ordersRes.body.some((o: any) => o.id === createdOrderId)).toBe(true);
    });
  });
});
