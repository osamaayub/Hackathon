import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Inject,
} from '@nestjs/common';
import { ContactService } from '../services/index.js';
import { CreateContactMessageDto } from '../dto/index.js';

// Public on purpose: visitors without an account can reach us. The global
// ArcjetGuard still applies its rate limits and bot checks to this route.
@Controller('contact')
export class ContactController {
  constructor(
    @Inject(ContactService) private readonly contactService: ContactService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  send(@Body() body: CreateContactMessageDto) {
    return this.contactService.send(body);
  }
}
