import { OnModuleInit } from '@nestjs/common';
import { Repository } from 'typeorm';
import { FoodCatalogItem, FoodEntry, IFoodRepository } from '../interfaces/food-repository.interface';
import { FoodEntryEntity } from '../entities/food.entity';
export declare class SqliteFoodRepository implements IFoodRepository, OnModuleInit {
    private readonly orm;
    private catalogDb;
    constructor(orm: Repository<FoodEntryEntity>);
    onModuleInit(): void;
    private toDomain;
    save(data: Partial<FoodEntry>): Promise<FoodEntry>;
    findById(id: string): Promise<FoodEntry | null>;
    findByUser(userId: string): Promise<FoodEntry[]>;
    findByUserAndDateRange(userId: string, startDate: string, endDate: string): Promise<FoodEntry[]>;
    update(id: string, data: Partial<FoodEntry>): Promise<void>;
    delete(id: string): Promise<void>;
    searchLocal(query: string): Promise<FoodCatalogItem[]>;
    findAllCatalog(): Promise<FoodCatalogItem[]>;
    findCatalogByName(name: string): Promise<FoodCatalogItem | null>;
    seedCatalog(items: Omit<FoodCatalogItem, 'id'>[]): void;
}
