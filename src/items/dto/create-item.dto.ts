import { IsDateString, IsInt, IsNotEmpty, IsOptional, IsString, IsUrl, Min } from 'class-validator';

export class CreateItemDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsOptional()
    @IsString()
    brand?: string;

    @IsOptional()
    @IsUrl()
    imageUrl?: string;

    @IsOptional()
    @IsString()
    barcode?: string;

    @IsOptional()
    @IsInt()
    @Min(1)
    quantity?: number;

    @IsDateString()
    expiryDate: string;
}
