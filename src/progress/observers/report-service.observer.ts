import { Injectable } from '@nestjs/common';
import { IProgressObserver } from '../interfaces/progress-observer.interface';
import { CaloriesRepository } from '../repositories/calories.repository';

@Injectable()
export class ReportServiceObserver implements IProgressObserver {
  constructor(private readonly caloriesRepo: CaloriesRepository) {}

  update(userId: string): void {
    this.caloriesRepo.rebuildDailySummary(userId);
  }
}
