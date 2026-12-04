import { BadRequestException, Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { AuthGuard } from '../auth/auth.guard';

@Controller('products')
export class ProductsController {   
    constructor(private productsService: ProductsService) {}

    @Get(':barcode')
    @UseGuards(AuthGuard) 
    async getProduct(@Param('barcode') barcode: string) {
        if (!/^\d{8,14}$/.test(barcode)) {
            throw new BadRequestException('Barcode tidak valid');
        }
        return this.productsService.findByBarcode(barcode);
    }
}
