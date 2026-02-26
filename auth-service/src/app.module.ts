import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { MessagingModule } from './infrastucture/messaging/messaging.module';

@Module({
  imports: [AuthModule, MessagingModule],
  controllers: [],
  providers: [AppService],
})
export class AppModule {}
