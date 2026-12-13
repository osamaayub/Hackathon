import { Module } from '@nestjs/common';
import { ContactController } from './controllers/index.js';
import { ContactService } from './services/index.js';

@Module({
  controllers: [ContactController],
  providers: [ContactService],
})
export class ContactModule {}
