import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../entities/usuario.entity';
import * as bcrypt from 'bcrypt';
import { isAfter, subYears } from 'date-fns';

@Injectable()
export class UsuarioService {

    constructor(
        @InjectRepository(Usuario)
        private usuarioRepository: Repository<Usuario>
    ) { }

    async findAll(): Promise<Usuario[]> {
        return this.usuarioRepository.find();
    }

    async findById(id: number): Promise<Usuario> {
        const usuario = await this.usuarioRepository.findOne({ where: { id } });
        if (!usuario)
            throw new HttpException('Usuário não encontrado!', HttpStatus.NOT_FOUND);
        return usuario;
    }

    async findByUsuario(usuario: string): Promise<Usuario | null> {
        return this.usuarioRepository.findOne({ where: { usuario } });
    }

    private validarMaioridade(dataNascimento: Date): void {
        const dezoitoAnosAtras = subYears(new Date(), 18);
        const ehMaiorDeIdade = isAfter(dezoitoAnosAtras, new Date(dataNascimento));

        if (!ehMaiorDeIdade)
            throw new HttpException(
                'Usuário deve ser maior de 18 anos!',
                HttpStatus.BAD_REQUEST
            );
    }

    async create(usuario: Usuario): Promise<Usuario> {
        this.validarMaioridade(usuario.dataNascimento);

        const usuarioExiste = await this.findByUsuario(usuario.usuario);
        if (usuarioExiste)
            throw new HttpException('Usuário já cadastrado!', HttpStatus.BAD_REQUEST);

        usuario.senha = await bcrypt.hash(usuario.senha, 10);
        return this.usuarioRepository.save(usuario);
    }

    async update(usuario: Usuario): Promise<Usuario> {
        await this.findById(usuario.id);
        this.validarMaioridade(usuario.dataNascimento);

        usuario.senha = await bcrypt.hash(usuario.senha, 10);
        return this.usuarioRepository.save(usuario);
    }
}