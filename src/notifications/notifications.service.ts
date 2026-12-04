import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { Notification } from './entities/notification.entity';
import { Item } from '../items/entities/item.entity';
import { addDays, daysBetween, todayWIB } from '../common/date.util';

const DAYS_BEFORE = 2;

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    @InjectRepository(Notification) private notifRepo: Repository<Notification>,
    @InjectRepository(Item) private itemsRepo: Repository<Item>,
  ) {}

  @Cron('0 7 * * *', { timeZone: 'Asia/Jakarta' })
  async handleCron() {
    const result = await this.checkExpiring();
    this.logger.log(`Cek kedaluwarsa: ${result.created} pengingat baru dari ${result.checked} item`);
  }

  async checkExpiring() {
    const today = todayWIB();
    const limit = addDays(today, DAYS_BEFORE);

    const items = await this.itemsRepo.find({
      where: { expiryDate: Between(today, limit) },
      relations: { user: true },
    });

    let created = 0;
    for (const item of items) {
      const exists = await this.notifRepo.existsBy({ item: { id: item.id }, forDate: today });
      if (exists) continue;

      const daysLeft = daysBetween(today, item.expiryDate);
      await this.notifRepo.save({
        message: this.buildMessage(item.name, daysLeft),
        forDate: today,
        user: { id: item.user.id },
        item: { id: item.id },
      });
      created++;
    }

    return { date: today, checked: items.length, created };
  }

  private buildMessage(name: string, daysLeft: number): string {
    if (daysLeft <= 0) return `${name} kedaluwarsa hari ini!`;
    if (daysLeft === 1) return `${name} kedaluwarsa besok`;
    return `${name} kedaluwarsa ${daysLeft} hari lagi`;
  }

  findAll(userId: number) {
    return this.notifRepo.find({
      where: { user: { id: userId } },
      relations: { item: true }, // ikut kirim data item-nya, biar Android bisa buka detailnya
      order: { createdAt: 'DESC' },
    });
  }

  async markRead(userId: number, id: number) {
    const notif = await this.notifRepo.findOne({ where: { id, user: { id: userId } } });
    if (!notif) throw new NotFoundException('Notifikasi tidak ditemukan');
    notif.isRead = true;
    return this.notifRepo.save(notif);
  }
}