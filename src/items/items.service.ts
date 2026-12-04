import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Item } from './entities/item.entity';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

@Injectable()
export class ItemsService {
  constructor(@InjectRepository(Item) private itemsRepo: Repository<Item>) {}

  create(userId: number, dto: CreateItemDto) {
    return this.itemsRepo.save({ ...dto, user: { id: userId } });
  }

  findAll(userId: number) {
    return this.itemsRepo.find({
      where: { user: { id: userId } }, 
      order: { expiryDate: 'ASC' },     
    });
  }

  async findOne(userId: number, id: number) {
    const item = await this.itemsRepo.findOne({
      where: { id, user: { id: userId } },
    });
    if (!item) throw new NotFoundException('Item tidak ditemukan');
    return item;
  }

  async update(userId: number, id: number, dto: UpdateItemDto){
    const item = await this.findOne(userId, id);
    Object.assign(item, dto);
    return this.itemsRepo.save(item);
  }

  async remove(userId: number, id: number) {
    const item = await this.findOne(userId, id);
    await this.itemsRepo.remove(item);
    return { message: 'Item dihapus' };
  }
}