import { Module } from '@nestjs/common';

import { RmqModule } from './infrastucture/rmq/rmq.module';
import { ConfigModule } from '@nestjs/config';
import { NotificationsModule } from './modules/notifications/notifications.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), RmqModule, NotificationsModule ]
})
export class AppModule {}
