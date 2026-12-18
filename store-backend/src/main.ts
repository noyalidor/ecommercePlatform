import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { randomBytes } from 'crypto';
import { existsSync } from 'fs';
import { Client } from 'pg';

async function ensureJwtSecret() {
  if (process.env.JWT_SECRET?.trim()) {
    return;
  }

  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    process.env.JWT_SECRET = randomBytes(32).toString('hex');
    return;
  }

  const client = new Client({ connectionString: databaseUrl });
  await client.connect();
  try {
    await client.query(
      'create table if not exists app_settings (name text primary key, value text not null)',
    );
    const existing = await client.query(
      "select value from app_settings where name = 'jwt_secret'",
    );
    if (existing.rows[0]?.value) {
      process.env.JWT_SECRET = existing.rows[0].value;
      return;
    }
    const secret = randomBytes(32).toString('hex');
    await client.query(
      "insert into app_settings (name, value) values ('jwt_secret', $1) on conflict (name) do nothing",
      [secret],
    );
    const saved = await client.query(
      "select value from app_settings where name = 'jwt_secret'",
    );
    process.env.JWT_SECRET = saved.rows[0].value;
  } finally {
    await client.end();
  }
}

async function bootstrap() {
  await ensureJwtSecret();
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useLogger(new Logger());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );
  if (process.env.FRONTEND_URL) {
    app.enableCors({
      origin: process.env.FRONTEND_URL,
      credentials: true,
    });
  }

  const frontendDist = [
    join(__dirname, '..', '..', 'store-frontend', 'dist'),
    join(process.cwd(), 'store-frontend', 'dist'),
  ].find((candidate) => existsSync(candidate));
  if (frontendDist) {
    app.useStaticAssets(frontendDist);
    const server = app.getHttpAdapter().getInstance();
    const apiPrefixes = [
      '/users',
      '/books',
      '/categories',
      '/genres',
      '/cart',
      '/orders',
      '/order-items',
      '/addresses',
    ];
    const authApiPaths = new Set([
      '/auth/providers',
      '/auth/login',
      '/auth/profile',
      '/auth/google',
      '/auth/google-redirect',
    ]);
    server.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      if (
        req.path.includes('.') ||
        authApiPaths.has(req.path) ||
        apiPrefixes.some(
          (prefix) => req.path === prefix || req.path.startsWith(`${prefix}/`),
        )
      ) {
        next();
        return;
      }
      res.sendFile(join(frontendDist, 'index.html'));
    });
  }

  const host = process.env.HOST?.trim() || '0.0.0.0';
  await app.listen(process.env.PORT ?? 43127, host);
}
bootstrap();
