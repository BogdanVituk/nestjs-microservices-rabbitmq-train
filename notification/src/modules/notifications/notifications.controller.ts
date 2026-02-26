import { Controller } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices';
import { RmqService } from 'src/infrastucture/rmq/rmq.service';

@Controller()
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService,
    private readonly rmqService: RmqService
  ) {}

  @EventPattern('auth.otp.requested')
  public async otpRequested(@Payload() data: any, @Ctx() ctx: RmqContext) {
    try {
      console.log('Received OTP request event:', data);
    
      this.rmqService.ack(ctx);
    } catch (error) {
      console.log('Error processing OTP request event:', error);

      this.rmqService.nack(ctx);
    }
  }
}
