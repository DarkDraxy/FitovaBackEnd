import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CommonModule } from './common/common.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ExerciseModule } from './exercise/exercise.module';
import { FoodModule } from './food/food.module';
import { ProgressModule } from './progress/progress.module';
import { UserEntity, PasswordResetTokenEntity } from './users/entities/user.entity';
import { SessionEntity } from './auth/entities/session.entity';
import { ExerciseEntity } from './exercise/entities/exercise.entity';
import { FoodEntryEntity } from './food/entities/food.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 5432),
        username: config.get<string>('DB_USERNAME', 'fitova'),
        password: config.get<string>('DB_PASSWORD', 'fitova_secret'),
        database: config.get<string>('DB_DATABASE', 'fitova_db'),
        entities: [
          UserEntity,
          PasswordResetTokenEntity,
          SessionEntity,
          ExerciseEntity,
          FoodEntryEntity,
        ],
        synchronize: true,
      }),
    }),
    CommonModule,
    UsersModule,
    AuthModule,
    ExerciseModule,
    FoodModule,
    ProgressModule,
  ],
})
export class AppModule {}
