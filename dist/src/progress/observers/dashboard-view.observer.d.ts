import { IProgressObserver } from '../interfaces/progress-observer.interface';
import { MetricsRepository } from '../repositories/metrics.repository';
export declare class DashboardViewObserver implements IProgressObserver {
    private readonly metricsRepo;
    constructor(metricsRepo: MetricsRepository);
    update(userId: string): void;
}
