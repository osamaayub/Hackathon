import { Global, Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { PrismaModule } from '@lib/database';
import { MailModule } from '@lib/mail';

@Global()
@Module({
  imports: [PrismaModule, MailModule],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}
