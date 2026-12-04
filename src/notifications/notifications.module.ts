import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Notification } from './entities/notification.entity';
import { Item } from '../items/entities/item.entity';
import { NotificationsService } from './notifications.service';
import { NotificationsController } from './notifications.controller';
import { RemindersController } from './reminders.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Notification, Item])],
  controllers: [NotificationsController, RemindersController],
  providers: [NotificationsService],
})
export class NotificationsModule {}