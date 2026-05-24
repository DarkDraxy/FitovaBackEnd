export interface DailySummary {
    totalCalories: number;
    protein: number;
    carbs: number;
    fat: number;
    lastUpdated: Date;
}
export declare class CaloriesRepository {
    private store;
    rebuildDailySummary(userId: string): void;
    getDailySummary(userId: string): DailySummary;
}
