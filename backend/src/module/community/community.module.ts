import { Module } from '@nestjs/common';
import { CommunityController } from './controllers/index.js';
import { CommunityService } from './services/index.js';

@Module({
  controllers: [CommunityController],
  providers: [CommunityService],
  exports: [CommunityService],
})
export class CommunityModule {}
