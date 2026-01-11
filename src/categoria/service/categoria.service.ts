import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Categoria } from '../entities/categoria.entity';

@Injectable()
export class CategoriaService {

    constructor(
        @InjectRepository(Categoria)
        private categoriaRepository: Repository<Categoria>
    ) {}

    async create(categoria: Categoria): Promise<Categoria> {
        return this.categoriaRepository.save(categoria);
    }

    async findAll(): Promise<Categoria[]> {
        return this.categoriaRepository.find();
    }

    async findById(id: number): Promise<Categoria> {
        const categoria = await this.categoriaRepository.findOne({
            where: { id }
        });
        if (!categoria) {
            throw new HttpException(
                'Categoria não encontrada',
                HttpStatus.NOT_FOUND,
            );
        }
        return categoria;
    }

    async findByNome(nome: string): Promise<Categoria[]> {
        return this.categoriaRepository.find({
            where: {
                nome: ILike(`%${nome}%`)
            }
        });
    }

    async update(categoria: Categoria): Promise<Categoria> {
        if (!categoria.id) {
            throw new HttpException(
                'Id da categoria é obrigatório para atualização',
                HttpStatus.BAD_REQUEST,
            );
        }
        await this.findById(categoria.id);
        return this.categoriaRepository.save(categoria);
    }

    async delete(id: number): Promise<void> {
        await this.findById(id);
        await this.categoriaRepository.delete(id);
    }
}
