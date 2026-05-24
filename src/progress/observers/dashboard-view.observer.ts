import { Injectable } from '@nestjs/common';
import { IProgressObserver } from '../interfaces/progress-observer.interface';
import { MetricsRepository } from '../repositories/metrics.repository';

@Injectable()
export class DashboardViewObserver implements IProgressObserver {
  constructor(private readonly metricsRepo: MetricsRepository) {}

  update(userId: string): void {
    this.metricsRepo.recalculate(userId);
  }
}
