import { Module } from '@nestjs/common';
import { ScheduleController } from './controllers/index.js';
import { ScheduleService } from './services/index.js';

@Module({
  controllers: [ScheduleController],
  providers: [ScheduleService],
})
export class ScheduleModule {}
