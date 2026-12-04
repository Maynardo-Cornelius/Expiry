import { Controller, Headers, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NotificationsService } from './notifications.service';

@Controller('reminders')
export class RemindersController {
  constructor(
    private notificationsService: NotificationsService,
    private config: ConfigService,
  ) {}

  @Post('run')
  @HttpCode(200)
  run(@Headers('x-cron-secret') secret: string) {
    if (!secret || secret !== this.config.get('CRON_SECRET')) {
      throw new UnauthorizedException();
    }
    return this.notificationsService.checkExpiring();
  }
}