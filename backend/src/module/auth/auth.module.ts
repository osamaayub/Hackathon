import { Module } from '@nestjs/common';
import { AuthModule as LibAuthModule } from '@lib/auth';
import { AuthController } from './controllers/index.js';

@Module({
  imports: [LibAuthModule],
  exports: [LibAuthModule],
  controllers: [AuthController],
})
export class AuthModule {}
