import { Module } from '@nestjs/common';
import { CommunityModule } from '@module/community';
import { CronController } from './controllers/index.js';
import { CronService } from './services/index.js';
import { CronSecretGuard } from './guards/index.js';

@Module({
  imports: [CommunityModule],
  controllers: [CronController],
  providers: [CronService, CronSecretGuard],
})
export class CronModule {}
