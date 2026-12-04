import { User } from 'src/users/entities/user.entity';
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Item {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  brand: string;

  @Column({ nullable: true })
  imageUrl: string;                

  @Column({ nullable: true })
  barcode: string;

  @Column({ default: 1 })           
  quantity: number;

  @Column({ type: 'date' })         
  expiryDate: string;               

  @CreateDateColumn()              
  createdAt: Date;

  @ManyToOne(() => User, (user) => user.items, { onDelete: 'CASCADE' })
  user: User;
}
