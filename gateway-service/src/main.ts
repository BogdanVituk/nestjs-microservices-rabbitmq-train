import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true
  }))

  const config = app.get(ConfigService) 

  app.enableCors({
    origin: config.getOrThrow<string>('HTTP_CORS').split(","),
    credentials: true
  });

  const port = config.getOrThrow<number>('HTTP_PORT')

  await app.listen(port);
}
bootstrap(); 
