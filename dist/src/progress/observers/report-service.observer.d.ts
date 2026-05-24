import { IProgressObserver } from '../interfaces/progress-observer.interface';
import { CaloriesRepository } from '../repositories/calories.repository';
export declare class ReportServiceObserver implements IProgressObserver {
    private readonly caloriesRepo;
    constructor(caloriesRepo: CaloriesRepository);
    update(userId: string): void;
}
