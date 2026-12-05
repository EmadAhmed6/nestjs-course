import {
  Injectable,
  NotFoundException,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { CreateProductDto } from './dtos/create-product.dto.js';
import { updateProductDto } from './dtos/update-product.dto.js';
import { UsersService } from '../users/users.service.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './products.entity.js';

export interface IProduct {
  id: number;
  title: string;
  description: string;
  price: number;
}
@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
  ) {}
  private products: IProduct[] = [
    {
      id: 1,
      title: 'ESAFS',
      description: 'SFAS',
      price: 22,
    },
    {
      id: 2,
      title: 'fsasfs',
      description: 'saaxzc',
      price: 22,
    },
    {
      id: 3,
      title: 'zxx',
      description: 'aaa',
      price: 22,
    },
  ];
  public create(dto: CreateProductDto) {
    const product = this.productsRepository.create(dto);
    return this.productsRepository.save(product);
  }

  public getAll() {
    return this.productsRepository.find();
  }

  public getOneBy(@Param('id', ParseIntPipe) id: number) {
    const product = this.productsRepository.findOne({ where: { id } });
    if (!product) throw new NotFoundException('product was not found');
    return product;
  }
  public async update(id: number, dto: updateProductDto) {
    const product = await this.getOneBy(id);
    if (!product) {
      throw new NotFoundException('product was not found');
    }
    product.title = dto.title ?? product?.title;
    product.description = dto.description ?? product?.description;
    product.price = dto.price ?? product?.price;
    return this.productsRepository.save(product);
  }

  public async delete(id: number) {
    const product = await this.getOneBy(id);
    if (!product) {
      throw new NotFoundException('product was not found');
    }
    await this.productsRepository.remove(product);
    return { message: 'product deleted' };
  }
}
