import { Module } from '@nestjs/common';
import { TaskController } from './controllers/index.js';
import { TaskService } from './services/index.js';

@Module({
  controllers: [TaskController],
  providers: [TaskService],
})
export class TaskModule {}
