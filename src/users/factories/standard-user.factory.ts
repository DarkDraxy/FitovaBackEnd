import { Injectable } from '@nestjs/common';
import { UserFactory } from './user.factory';
import { IUser, RegisterDTO } from '../interfaces/user.interface';
import { UsuarioFinal } from '../entities/standard-user.entity';
import { UserRepository } from '../repositories/user.repository';

@Injectable()
export class StandardUserFactory extends UserFactory {
  constructor(userRepo: UserRepository) {
    super(userRepo);
  }

  create(data: RegisterDTO): IUser {
    return new UsuarioFinal({
      ...data,
      role: 'usuario',
      status: 'activo',
      permissions: ['read:own', 'write:own'],
      createdAt: new Date(),
    });
  }
}
