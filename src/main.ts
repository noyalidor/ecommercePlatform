import { NestFactory } from '@nestjs/core';

async function bootstrap() {
  // The host looks for a Nest entry at src/main.ts. The built server is the
  // compiled bookstore backend, which serves both the API and the shop.
  void NestFactory;
  await import('../store-backend/dist/main.js');
}

bootstrap();
