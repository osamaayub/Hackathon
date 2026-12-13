import { Module } from '@nestjs/common';
import { SubmissionController } from './controllers/index.js';
import { SubmissionService } from './services/index.js';

@Module({
  controllers: [SubmissionController],
  providers: [SubmissionService],
})
export class SubmissionModule {}
