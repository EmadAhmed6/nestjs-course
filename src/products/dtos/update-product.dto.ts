import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  Min,
} from 'class-validator';

export class updateProductDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  @Length(2, 150)
  title: string;

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  description: string;

  @IsNumber()
  @IsNotEmpty()
  @Min(0, { message: 'السعر لازم يكون 0 أو أكبر' })
  @IsOptional()
  price: number;
}
