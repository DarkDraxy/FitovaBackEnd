export interface UserMetrics {
    totalExercises: number;
    totalFoodEntries: number;
    totalCalories: number;
    lastUpdated: Date;
}
export declare class MetricsRepository {
    private store;
    recalculate(userId: string): void;
    getMetrics(userId: string): UserMetrics;
    setFoodCount(userId: string, count: number): void;
    setExerciseCount(userId: string, count: number): void;
}
