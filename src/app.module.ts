import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';   
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ItemsModule } from './items/items.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ProductsModule } from './products/products.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),    
    TypeOrmModule.forRoot({                      
      type: 'postgres',
      url: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      autoLoadEntities: true,
      synchronize: true,
    }), ItemsModule, UsersModule, AuthModule, ProductsModule, NotificationsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}