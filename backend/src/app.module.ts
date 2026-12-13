import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ScheduleModule as CronScheduleModule } from '@nestjs/schedule';
import { ArcjetGuard } from '@common/guards';
import { ArcjetModule, CacheModule, MailModule, PrismaModule } from '@lib';
import {
  AuthModule,
  CommunityModule,
  ContactModule,
  CronModule,
  HackathonModule,
  ScheduleModule,
  SubmissionModule,
  TaskModule,
  TeamModule,
  UserModule,
} from '@module';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

@Module({
  imports: [
    CronScheduleModule.forRoot(),
    ArcjetModule,
    PrismaModule,
    CacheModule,
    MailModule,
    AuthModule,
    UserModule,
    HackathonModule,
    TeamModule,
    SubmissionModule,
    TaskModule,
    ScheduleModule,
    ContactModule,
    CommunityModule,
    CronModule,
  ],
  controllers: [AppController],
  providers: [AppService, { provide: APP_GUARD, useClass: ArcjetGuard }],
})
export class AppModule {}
