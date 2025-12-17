import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity() // Esto le dice a TypeORM que esta clase es una tabla en la BD
export class Product {
    @PrimaryGeneratedColumn('uuid') // Genera IDs únicos locos tipo "a1b2-c3d4..."
    id: string;

    @Column('text')
    name: string;

    @Column('text')
    description: string;

    @Column('float') // float para decimales (dinero)
    price: number;

    @Column('text', { default: 'https://via.placeholder.com/150' }) 
    image: string;

    @Column('int')
    stock: number;

    @Column('text', { nullable: true }) // Puede estar vacío si no hay foto aún
    slug: string; // Para la url (ej: nike-air-force-1)
}