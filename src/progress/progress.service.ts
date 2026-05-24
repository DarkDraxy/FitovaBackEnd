import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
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
import { ValidationException } from '../common/exceptions/validation.exception';

@Injectable()
export class ProgressService implements IProgressSubject, OnModuleInit {
  private observers: IProgressObserver[] = [];

  constructor(
    private readonly userReader: UserRepository,
    @Inject('IExerciseRepository')
    private readonly exerciseRepo: IExerciseRepository,
    @Inject('IFoodRepository')
    private readonly foodRepo: IFoodRepository,
    private readonly metricsRepo: MetricsRepository,
    private readonly caloriesRepo: CaloriesRepository,
    private readonly dashboardObserver: DashboardViewObserver,
    private readonly reportObserver: ReportServiceObserver,
  ) {}

  onModuleInit() {
    this.subscribe(this.dashboardObserver);
    this.subscribe(this.reportObserver);
  }

  subscribe(observer: IProgressObserver): void {
    this.observers.push(observer);
  }

  unsubscribe(observer: IProgressObserver): void {
    this.observers = this.observers.filter((o) => o !== observer);
  }

  notify(userId: string): void {
    this.observers.forEach((observer) => observer.update(userId));
  }

  async getDashboardMetrics(userId: string) {
    const user = await this.userReader.findById(userId);
    if (!user) {
      throw new ValidationException('Usuario no encontrado');
    }

    const exercises = await this.exerciseRepo.findByUser(userId);
    const foods = await this.foodRepo.findByUser(userId);
    const today = new Date().toISOString().split('T')[0];

    const todayFoods = foods.filter(
      (food) => food.createdAt && this.toDateKey(food.createdAt) === today,
    );
    const todayCalories = todayFoods.reduce(
      (sum, food) => sum + (food.calories ?? 0),
      0,
    );

    this.metricsRepo.setExerciseCount(userId, exercises.length);
    this.metricsRepo.setFoodCount(userId, foods.length);

    const storedMetrics = this.metricsRepo.getMetrics(userId);
    const storedCalories = this.caloriesRepo.getDailySummary(userId);

    return {
      todayCalories,
      todayProtein: storedCalories.protein,
      todayCarbs: storedCalories.carbs,
      todayFat: storedCalories.fat,
      totalSessions: exercises.length,
      totalExercises: exercises.length,
      totalFoodEntries: foods.length,
      recentExercises: exercises.slice(0, 5),
      recentFoods: foods.slice(0, 5),
      metrics: {
        ...storedMetrics,
        totalCalories: todayCalories,
      },
      calories: {
        totalCalories: todayCalories,
        protein: storedCalories.protein,
        carbs: storedCalories.carbs,
        fat: storedCalories.fat,
        lastUpdated: storedCalories.lastUpdated,
      },
    };
  }

  async getFilteredHistory(userId: string, query: ReportQuery) {
    const startDate = query.startDate ?? new Date(0).toISOString().split('T')[0];
    const endDate = query.endDate ?? new Date().toISOString().split('T')[0];

    if (startDate > endDate) {
      throw new ValidationException('Rango de fechas inválido (RN-17)');
    }

    const exercises = await this.exerciseRepo.findByUserAndDateRange(
      userId,
      startDate,
      endDate,
    );
    const foods = await this.foodRepo.findByUserAndDateRange(
      userId,
      startDate,
      endDate,
    );

    return {
      exercises,
      foods,
      metrics: {
        exerciseCount: exercises.length,
        foodCount: foods.length,
        totalSessions: exercises.length,
      },
    };
  }

  private toDateKey(date: Date): string {
    return date.toISOString().split('T')[0];
  }
}
