import { Injectable } from '@nestjs/common';

@Injectable()
export class PaymentService {
    initPayment() {
        return "Payment initialized successfully";
    }
}
