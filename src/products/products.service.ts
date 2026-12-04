import { BadGatewayException, Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class ProductsService {
  async findByBarcode(barcode: string) {
    const url = `https://world.openfoodfacts.org/api/v2/product/${barcode}.json?fields=product_name,brands,image_front_url`;

    let data: any;
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Expiry/1.0 (tugas sekolah)' }, // OFF minta app memperkenalkan diri
        signal: AbortSignal.timeout(5000), // nyerah kalau > 5 detik
      });
      data = await res.json();
    } catch {
      throw new BadGatewayException('Gagal menghubungi Open Food Facts');
    }

    if (data.status !== 1) {
      throw new NotFoundException('Produk tidak ditemukan');
    }

    return {
        barcode,
        name: data.product.product_name ?? null,
        brand: data.product.brands ?? null,
        imageUrl: data.product.image_front_url ?? null,
    };
  }
}