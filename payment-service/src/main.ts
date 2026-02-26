import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { type MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get(ConfigService);

  const url = `${config.getOrThrow<string>('GRPC_HOST')}:${config.getOrThrow<string>('GRPC_PORT')}`

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.GRPC,
    options: {
      package: 'payment.v1',
      protoPath: 'node_modules/@krutish/contracts/proto/payment.proto',
      url: url,
      loader: { 
        keepCase: false,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true 
      }
    }
  })
  await app.listen(3000);
}
bootstrap();
