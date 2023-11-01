import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    // ! For DTOs
    new ValidationPipe({
      whitelist: true, // ! To Prevent Random Arguments
    }),
  );
  app.enableCors();
  await app.listen(3000);
}
bootstrap();
