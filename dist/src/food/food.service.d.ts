import { IFoodRepository } from './interfaces/food-repository.interface';
import { ProgressService } from '../progress/progress.service';
import { CreateFoodDto } from './dto/create-food.dto';
import { DateRangeQueryDto } from '../common/dto/date-range-query.dto';
export declare class FoodService {
    private readonly foodRepo;
    private readonly progressService;
    constructor(foodRepo: IFoodRepository, progressService: ProgressService);
    register(data: CreateFoodDto, userId: string): Promise<import("./interfaces/food-repository.interface").FoodEntry>;
    findByUser(userId: string, query?: DateRangeQueryDto): Promise<import("./interfaces/food-repository.interface").FoodEntry[]>;
    findById(id: string, userId: string): Promise<import("./interfaces/food-repository.interface").FoodEntry>;
    search(query: string): Promise<{
        message?: string | undefined;
        results: {
            id: number;
            name: string;
            calories: number;
            caloriesPer100g: number;
            unit: string;
            servingSize: string;
        }[];
    }>;
    getCatalog(): Promise<{
        id: number;
        name: string;
        calories: number;
        caloriesPer100g: number;
        unit: string;
        servingSize: string;
    }[]>;
    update(id: string, data: Partial<CreateFoodDto>, userId: string): Promise<import("./interfaces/food-repository.interface").FoodEntry | null>;
    delete(id: string, userId: string): Promise<void>;
    private toCatalogResponse;
    private estimateCalories;
    private validate;
}
