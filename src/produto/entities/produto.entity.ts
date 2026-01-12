import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Categoria } from '../../categoria/entities/categoria.entity';

@Entity({ name: 'tb_produto' })
export class Produto {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 100 })
    nome: string;

    @Column('decimal', { precision: 10, scale: 2 })
    preco: number;

    @Column()
    estoque: number;

    @ManyToOne( () => Categoria,categoria => categoria.produto,{ onDelete: 'CASCADE' })
    categoria: Categoria;
}
