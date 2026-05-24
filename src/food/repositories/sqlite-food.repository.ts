import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import BetterSqlite3 = require('better-sqlite3');
import * as fs from 'fs';
import * as path from 'path';
import {
  FoodCatalogItem,
  FoodEntry,
  IFoodRepository,
} from '../interfaces/food-repository.interface';
import { FoodEntryEntity } from '../entities/food.entity';

@Injectable()
export class SqliteFoodRepository implements IFoodRepository, OnModuleInit {
  private catalogDb: BetterSqlite3.Database | null = null;

  constructor(
    @InjectRepository(FoodEntryEntity)
    private readonly orm: Repository<FoodEntryEntity>,
  ) {}

  onModuleInit() {
    const dbPath =
      process.env.FOOD_CATALOG_DB ?? path.join(process.cwd(), 'data', 'foods.db');
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    this.catalogDb = new BetterSqlite3(dbPath);
    this.catalogDb.exec(`
      CREATE TABLE IF NOT EXISTS food_catalog (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        calories_per_100g REAL NOT NULL,
        unit TEXT NOT NULL DEFAULT 'g'
      );
    `);
  }

  private toDomain(entity: FoodEntryEntity): FoodEntry {
    return {
      id: entity.id,
      userId: entity.userId,
      name: entity.name,
      quantity: entity.quantity,
      unit: entity.unit,
      mealTime: entity.mealTime,
      calories: entity.calories,
      createdAt: entity.createdAt,
    };
  }

  async save(data: Partial<FoodEntry>): Promise<FoodEntry> {
    const saved = await this.orm.save(data);
    return this.toDomain(saved);
  }

  async findById(id: string): Promise<FoodEntry | null> {
    const entity = await this.orm.findOneBy({ id });
    return entity ? this.toDomain(entity) : null;
  }

  async findByUser(userId: string): Promise<FoodEntry[]> {
    const entities = await this.orm.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
    return entities.map((e) => this.toDomain(e));
  }

  async findByUserAndDateRange(
    userId: string,
    startDate: string,
    endDate: string,
  ): Promise<FoodEntry[]> {
    const entities = await this.orm
      .createQueryBuilder('food')
      .where('food.userId = :userId', { userId })
      .andWhere('DATE(food.createdAt) >= :startDate', { startDate })
      .andWhere('DATE(food.createdAt) <= :endDate', { endDate })
      .orderBy('food.createdAt', 'DESC')
      .getMany();
    return entities.map((e) => this.toDomain(e));
  }

  async update(id: string, data: Partial<FoodEntry>): Promise<void> {
    await this.orm.update(id, data);
  }

  async delete(id: string): Promise<void> {
    await this.orm.delete(id);
  }

  async searchLocal(query: string): Promise<FoodCatalogItem[]> {
    if (!this.catalogDb) {
      return [];
    }
    const rows = this.catalogDb
      .prepare(
        `SELECT id, name, calories_per_100g as caloriesPer100g, unit
         FROM food_catalog
         WHERE name LIKE ?
         ORDER BY name ASC
         LIMIT 50`,
      )
      .all(`%${query}%`) as FoodCatalogItem[];
    return rows;
  }

  async findAllCatalog(): Promise<FoodCatalogItem[]> {
    if (!this.catalogDb) {
      return [];
    }
    return this.catalogDb
      .prepare(
        `SELECT id, name, calories_per_100g as caloriesPer100g, unit
         FROM food_catalog
         ORDER BY name ASC`,
      )
      .all() as FoodCatalogItem[];
  }

  async findCatalogByName(name: string): Promise<FoodCatalogItem | null> {
    if (!this.catalogDb) {
      return null;
    }
    const row = this.catalogDb
      .prepare(
        `SELECT id, name, calories_per_100g as caloriesPer100g, unit
         FROM food_catalog
         WHERE LOWER(name) = LOWER(?)
         LIMIT 1`,
      )
      .get(name) as FoodCatalogItem | undefined;
    return row ?? null;
  }

  seedCatalog(items: Omit<FoodCatalogItem, 'id'>[]): void {
    if (!this.catalogDb) return;

    const count = this.catalogDb
      .prepare('SELECT COUNT(*) as total FROM food_catalog')
      .get() as { total: number };

    if (count.total > 0) {
      return;
    }

    const insert = this.catalogDb.prepare(
      `INSERT INTO food_catalog (name, calories_per_100g, unit) VALUES (?, ?, ?)`,
    );
    const tx = this.catalogDb.transaction((rows: Omit<FoodCatalogItem, 'id'>[]) => {
      for (const item of rows) {
        insert.run(item.name, item.caloriesPer100g, item.unit);
      }
    });
    tx(items);
  }
}
