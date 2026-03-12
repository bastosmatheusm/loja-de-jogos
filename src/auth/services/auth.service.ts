import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsuarioService } from '../../usuario/services/usuario.service';

@Injectable()
export class AuthService {

    constructor(
        private usuarioService: UsuarioService,
        private jwtService: JwtService
    ) { }

    async validateUser(username: string, password: string): Promise<any> {
        const usuario = await this.usuarioService.findByUsuario(username);

        if (!usuario) return null;

        const senhaValida = await bcrypt.compare(password, usuario.senha);
        if (!senhaValida) return null;

        const { senha, ...result } = usuario;
        return result;
    }

    async login(usuarioParam: any) {
        const payload = {
            sub: usuarioParam.id,
            usuario: usuarioParam.usuario
        };

        return {
            id: usuarioParam.id,
            usuario: usuarioParam.usuario,
            token: `Bearer ${this.jwtService.sign(payload)}`
        };
    }
}