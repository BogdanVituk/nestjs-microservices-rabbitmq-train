import { Global, Module } from '@nestjs/common';
import { MessagingService } from './messaging.service';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Global()
@Module({

  imports: [
    ClientsModule.registerAsync([
      {
        name: `NOTIFICATIONS_CLIENT`,
        useFactory: () => ({
          transport: Transport.RMQ,
          options: {
            urls: ['amqp://guest:123456@localhost:5672'],
            queue: 'notifications_queue',
            queueOptions: { 
              durable: false  
            }
          }
        })
      }
    ])
  ],
  providers: [MessagingService],
  exports: [MessagingService]
})
export class MessagingModule {}
