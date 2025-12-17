import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {

  // 1. Inyectamos el Repositorio de Productos
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) { }

  // 2. Método para CREAR
  async create(createProductDto: CreateProductDto) {
    // Crea una instancia del producto (todavía no lo guarda)
    const product = this.productRepository.create(createProductDto);
    // Lo guarda en la base de datos
    await this.productRepository.save(product);
    return product;
  }

  // 3. Método para LEER TODOS
  async findAll() {
    return await this.productRepository.find();
  }

  async findOne(id: string) {
    const product = await this.productRepository.findOneBy({ id });
    if (!product) {
      throw new Error('Producto no encontrado'); 
    }
    return product;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}