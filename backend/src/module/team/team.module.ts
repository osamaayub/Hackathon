import { Module } from '@nestjs/common';
import { TeamController } from './controllers/index.js';
import { TeamService } from './services/index.js';

@Module({
  controllers: [TeamController],
  providers: [TeamService],
})
export class TeamModule {}
