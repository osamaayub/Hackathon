import { Module } from '@nestjs/common';
import { HackathonController } from './controllers/index.js';
import { HackathonService } from './services/index.js';

@Module({
  controllers: [HackathonController],
  providers: [HackathonService],
})
export class HackathonModule {}
