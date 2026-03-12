import { Exclude, Transform, TransformFnParams } from "class-transformer";
import { IsNotEmpty, IsEmail, MinLength } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'tb_usuarios' })
export class Usuario {

    @PrimaryGeneratedColumn()
    id: number;

    @Transform(({ value }: TransformFnParams) => value?.trim())
    @IsNotEmpty()
    @Column({ length: 100, nullable: false })
    nome: string;

    @IsEmail()
    @IsNotEmpty()
    @Column({ length: 100, nullable: false, unique: true })
    usuario: string;

    @Exclude()
    @IsNotEmpty()
    @MinLength(8)
    @Column({ length: 100, nullable: false })
    senha: string;

    @IsNotEmpty()
    @Column({ type: 'date', nullable: false })
    dataNascimento: Date;

    @Column({ length: 500, nullable: true })
    foto: string;
}