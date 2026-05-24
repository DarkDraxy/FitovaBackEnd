import { OnModuleInit } from '@nestjs/common';
import { IProgressSubject } from './interfaces/progress-subject.interface';
import { IProgressObserver } from './interfaces/progress-observer.interface';
import { UserRepository } from '../users/repositories/user.repository';
import { IExerciseRepository } from '../exercise/interfaces/exercise-repository.interface';
import { IFoodRepository } from '../food/interfaces/food-repository.interface';
import { MetricsRepository } from './repositories/metrics.repository';
import { CaloriesRepository } from './repositories/calories.repository';
import { DashboardViewObserver } from './observers/dashboard-view.observer';
import { ReportServiceObserver } from './observers/report-service.observer';
import { ReportQuery } from './dto/report-query.dto';
export declare class ProgressService implements IProgressSubject, OnModuleInit {
    private readonly userReader;
    private readonly exerciseRepo;
    private readonly foodRepo;
    private readonly metricsRepo;
    private readonly caloriesRepo;
    private readonly dashboardObserver;
    private readonly reportObserver;
    private observers;
    constructor(userReader: UserRepository, exerciseRepo: IExerciseRepository, foodRepo: IFoodRepository, metricsRepo: MetricsRepository, caloriesRepo: CaloriesRepository, dashboardObserver: DashboardViewObserver, reportObserver: ReportServiceObserver);
    onModuleInit(): void;
    subscribe(observer: IProgressObserver): void;
    unsubscribe(observer: IProgressObserver): void;
    notify(userId: string): void;
    getDashboardMetrics(userId: string): Promise<{
        todayCalories: number;
        todayProtein: number;
        todayCarbs: number;
        todayFat: number;
        totalSessions: number;
        totalExercises: number;
        totalFoodEntries: number;
        recentExercises: import("../exercise/interfaces/exercise-repository.interface").Exercise[];
        recentFoods: import("../food/interfaces/food-repository.interface").FoodEntry[];
        metrics: {
            totalCalories: number;
            totalExercises: number;
            totalFoodEntries: number;
            lastUpdated: Date;
        };
        calories: {
            totalCalories: number;
            protein: number;
            carbs: number;
            fat: number;
            lastUpdated: Date;
        };
    }>;
    getFilteredHistory(userId: string, query: ReportQuery): Promise<{
        exercises: import("../exercise/interfaces/exercise-repository.interface").Exercise[];
        foods: import("../food/interfaces/food-repository.interface").FoodEntry[];
        metrics: {
            exerciseCount: number;
            foodCount: number;
            totalSessions: number;
        };
    }>;
    private toDateKey;
}
