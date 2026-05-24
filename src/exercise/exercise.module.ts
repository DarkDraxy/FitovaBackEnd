import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExerciseController } from './exercise.controller';
import { ExerciseService } from './exercise.service';
import { SQLiteExerciseRepository } from './repositories/sqlite-exercise.repository';
import { ExerciseEntity } from './entities/exercise.entity';
import { ProgressModule } from '../progress/progress.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ExerciseEntity]),
    forwardRef(() => ProgressModule),
    AuthModule,
  ],
  controllers: [ExerciseController],
  providers: [
    ExerciseService,
  {
      provide: 'IExerciseRepository',
      useClass: SQLiteExerciseRepository,
    },
  ],
  exports: [ExerciseService, 'IExerciseRepository'],
})
export class ExerciseModule {}
