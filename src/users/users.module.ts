import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { UserRepository } from './repositories/user.repository';
import { StandardUserFactory } from './factories/standard-user.factory';
import { ExpertFactory } from './factories/expert.factory';
import {
  PasswordResetTokenEntity,
  UserEntity,
} from './entities/user.entity';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity, PasswordResetTokenEntity]),
    forwardRef(() => AuthModule),
  ],
  controllers: [UsersController],
  providers: [
    UsersService,
    UserRepository,
    StandardUserFactory,
    ExpertFactory,
  ],
  exports: [
    UserRepository,
    StandardUserFactory,
    ExpertFactory,
    UsersService,
  ],
})
export class UsersModule {}
