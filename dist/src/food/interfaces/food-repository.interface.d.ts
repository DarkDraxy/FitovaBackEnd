export interface FoodEntry {
    id?: string;
    userId: string;
    name: string;
    quantity: number;
    unit: string;
    mealTime: string;
    calories?: number;
    createdAt?: Date;
}
export interface FoodCatalogItem {
    id: number;
    name: string;
    caloriesPer100g: number;
    unit: string;
}
export interface IFoodRepository {
    save(food: Partial<FoodEntry>): Promise<FoodEntry>;
    findById(id: string): Promise<FoodEntry | null>;
    findByUser(userId: string): Promise<FoodEntry[]>;
    findByUserAndDateRange(userId: string, startDate: string, endDate: string): Promise<FoodEntry[]>;
    update(id: string, data: Partial<FoodEntry>): Promise<void>;
    delete(id: string): Promise<void>;
    searchLocal(query: string): Promise<FoodCatalogItem[]>;
    findAllCatalog(): Promise<FoodCatalogItem[]>;
    findCatalogByName(name: string): Promise<FoodCatalogItem | null>;
}
