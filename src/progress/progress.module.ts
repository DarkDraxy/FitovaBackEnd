import { Module, forwardRef } from '@nestjs/common';
import { ProgressController } from './progress.controller';
import { ProgressService } from './progress.service';
import { MetricsRepository } from './repositories/metrics.repository';
import { CaloriesRepository } from './repositories/calories.repository';
import { DashboardViewObserver } from './observers/dashboard-view.observer';
import { ReportServiceObserver } from './observers/report-service.observer';
import { UsersModule } from '../users/users.module';
import { ExerciseModule } from '../exercise/exercise.module';
import { FoodModule } from '../food/food.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    UsersModule,
    forwardRef(() => ExerciseModule),
    forwardRef(() => FoodModule),
    AuthModule,
  ],
  controllers: [ProgressController],
  providers: [
    ProgressService,
    MetricsRepository,
    CaloriesRepository,
    DashboardViewObserver,
    ReportServiceObserver,
  ],
  exports: [ProgressService],
})
export class ProgressModule {}
