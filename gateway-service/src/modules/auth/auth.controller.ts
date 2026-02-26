import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthClientGrpc } from './auth.grpc';
import { SendOtpRequest } from '@krutish/contracts/gen/auth';

@Controller()
export class AuthController {

  constructor(private readonly client: AuthClientGrpc) {}

  @Post('otp/send')
  public async sendOtp(@Body() dto: SendOtpRequest) {
    return this.client.sendOtp(dto);
  }
}
