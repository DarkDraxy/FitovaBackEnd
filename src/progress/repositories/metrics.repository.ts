import { Injectable } from '@nestjs/common';

export interface UserMetrics {
  totalExercises: number;
  totalFoodEntries: number;
  totalCalories: number;
  lastUpdated: Date;
}

@Injectable()
export class MetricsRepository {
  private store = new Map<string, UserMetrics>();

  recalculate(userId: string): void {
    const current = this.store.get(userId) ?? {
      totalExercises: 0,
      totalFoodEntries: 0,
      totalCalories: 0,
      lastUpdated: new Date(),
    };
    current.totalExercises += 1;
    current.lastUpdated = new Date();
    this.store.set(userId, current);
  }

  getMetrics(userId: string): UserMetrics {
    return (
      this.store.get(userId) ?? {
        totalExercises: 0,
        totalFoodEntries: 0,
        totalCalories: 0,
        lastUpdated: new Date(),
      }
    );
  }

  setFoodCount(userId: string, count: number): void {
    const current = this.getMetrics(userId);
    current.totalFoodEntries = count;
    current.lastUpdated = new Date();
    this.store.set(userId, current);
  }

  setExerciseCount(userId: string, count: number): void {
    const current = this.getMetrics(userId);
    current.totalExercises = count;
    current.lastUpdated = new Date();
    this.store.set(userId, current);
  }
}
