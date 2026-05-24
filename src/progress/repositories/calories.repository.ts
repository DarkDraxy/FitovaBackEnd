import { Injectable } from '@nestjs/common';

export interface DailySummary {
  totalCalories: number;
  protein: number;
  carbs: number;
  fat: number;
  lastUpdated: Date;
}

@Injectable()
export class CaloriesRepository {
  private store = new Map<string, DailySummary>();

  rebuildDailySummary(userId: string): void {
    const current = this.store.get(userId) ?? {
      totalCalories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      lastUpdated: new Date(),
    };
    current.totalCalories += 100;
    current.lastUpdated = new Date();
    this.store.set(userId, current);
  }

  getDailySummary(userId: string): DailySummary {
    return (
      this.store.get(userId) ?? {
        totalCalories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        lastUpdated: new Date(),
      }
    );
  }
}
