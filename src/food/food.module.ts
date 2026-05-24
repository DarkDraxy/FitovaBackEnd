import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FoodController } from './food.controller';
import { FoodService } from './food.service';
import { SqliteFoodRepository } from './repositories/sqlite-food.repository';
import { FoodEntryEntity } from './entities/food.entity';
import { ProgressModule } from '../progress/progress.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([FoodEntryEntity]),
    forwardRef(() => ProgressModule),
    AuthModule,
  ],
  controllers: [FoodController],
  providers: [
    FoodService,
    SqliteFoodRepository,
    {
      provide: 'IFoodRepository',
      useExisting: SqliteFoodRepository,
    },
  ],
  exports: [FoodService, 'IFoodRepository', SqliteFoodRepository],
})
export class FoodModule {}
