import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Configuration CORS
  app.enableCors();
  
  const port = process.env.PORT ?? 3000;
  await app.listen(port, '0.0.0.0');
  console.log(`✓ Application is running on: http://0.0.0.0:${port}`);
}
bootstrap().catch(err => {
  console.error('Failed to bootstrap:', err);
  process.exit(1);
});
