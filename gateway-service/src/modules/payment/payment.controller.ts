import { Body, Controller, Post } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { InitPaymentRequest } from './dto/requests/init.payment.request';

@Controller('payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('/init')
  async initPayment(
    @Body() initPaymentRequest: InitPaymentRequest
      
  ) {
    return this.paymentService.initPayment();
  }
}
