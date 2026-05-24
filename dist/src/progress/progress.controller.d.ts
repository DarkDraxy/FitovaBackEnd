import { ProgressService } from './progress.service';
import { ReportQuery } from './dto/report-query.dto';
export declare class ProgressController {
    private readonly progressService;
    constructor(progressService: ProgressService);
    getDashboard(user: {
        userId: string;
    }): Promise<{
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
    getHistory(query: ReportQuery, user: {
        userId: string;
    }): Promise<{
        exercises: import("../exercise/interfaces/exercise-repository.interface").Exercise[];
        foods: import("../food/interfaces/food-repository.interface").FoodEntry[];
        metrics: {
            exerciseCount: number;
            foodCount: number;
            totalSessions: number;
        };
    }>;
}
