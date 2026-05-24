import { FoodService } from './food.service';
import { CreateFoodDto } from './dto/create-food.dto';
import { DateRangeQueryDto } from '../common/dto/date-range-query.dto';
export declare class FoodController {
    private readonly foodService;
    constructor(foodService: FoodService);
    getCatalog(): Promise<{
        id: number;
        name: string;
        calories: number;
        caloriesPer100g: number;
        unit: string;
        servingSize: string;
    }[]>;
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
    findAll(user: {
        userId: string;
    }, query: DateRangeQueryDto): Promise<import("./interfaces/food-repository.interface").FoodEntry[]>;
    findOne(id: string, user: {
        userId: string;
    }): Promise<import("./interfaces/food-repository.interface").FoodEntry>;
    register(dto: CreateFoodDto, user: {
        userId: string;
    }): Promise<import("./interfaces/food-repository.interface").FoodEntry>;
    update(id: string, dto: CreateFoodDto, user: {
        userId: string;
    }): Promise<import("./interfaces/food-repository.interface").FoodEntry | null>;
    delete(id: string, user: {
        userId: string;
    }): Promise<void>;
}
