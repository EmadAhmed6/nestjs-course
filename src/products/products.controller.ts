import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { CreateProductDto } from './dtos/create-product.dto.js';
import { updateProductDto } from './dtos/update-product.dto.js';
import { ProductsService } from './products.service.js';

@Controller('/api/products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {
    this.productsService = productsService;
  }

  @Post()
  public createProducts(@Body() body: CreateProductDto) {
    return this.productsService.create(body);
  }

  @Get()
  public getAllProducts() {
    return this.productsService.getAll();
  }

  @Get(':id')
  public getSingleProduct(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.getOneBy(id);
  }

  @Put(':id')
  public updateProduct(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: updateProductDto,
  ) {
    return this.productsService.update(id, body);
  }

  @Delete(':id')
  public deleteProduct(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.delete(id);
  }
}
