import { SendOtpRequest } from '@krutish/contracts/gen/auth';
import { Injectable } from '@nestjs/common';
import { MessagingService } from 'src/infrastucture/messaging/messaging.service';

@Injectable()
export class AuthService {
    public constructor(
        private readonly messagingService: MessagingService
    ) {
        
    }

    public async sendOtp(data: SendOtpRequest) {
        
        await this.messagingService.otpRequest(data);

        return { ok: true }
    }
}
