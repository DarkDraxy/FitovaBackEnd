"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SqliteFoodRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const BetterSqlite3 = require("better-sqlite3");
const fs = require("fs");
const path = require("path");
const food_entity_1 = require("../entities/food.entity");
let SqliteFoodRepository = class SqliteFoodRepository {
    constructor(orm) {
        this.orm = orm;
        this.catalogDb = null;
    }
    onModuleInit() {
        const dbPath = process.env.FOOD_CATALOG_DB ?? path.join(process.cwd(), 'data', 'foods.db');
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
    toDomain(entity) {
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
    async save(data) {
        const saved = await this.orm.save(data);
        return this.toDomain(saved);
    }
    async findById(id) {
        const entity = await this.orm.findOneBy({ id });
        return entity ? this.toDomain(entity) : null;
    }
    async findByUser(userId) {
        const entities = await this.orm.find({
            where: { userId },
            order: { createdAt: 'DESC' },
        });
        return entities.map((e) => this.toDomain(e));
    }
    async findByUserAndDateRange(userId, startDate, endDate) {
        const entities = await this.orm
            .createQueryBuilder('food')
            .where('food.userId = :userId', { userId })
            .andWhere('DATE(food.createdAt) >= :startDate', { startDate })
            .andWhere('DATE(food.createdAt) <= :endDate', { endDate })
            .orderBy('food.createdAt', 'DESC')
            .getMany();
        return entities.map((e) => this.toDomain(e));
    }
    async update(id, data) {
        await this.orm.update(id, data);
    }
    async delete(id) {
        await this.orm.delete(id);
    }
    async searchLocal(query) {
        if (!this.catalogDb) {
            return [];
        }
        const rows = this.catalogDb
            .prepare(`SELECT id, name, calories_per_100g as caloriesPer100g, unit
         FROM food_catalog
         WHERE name LIKE ?
         ORDER BY name ASC
         LIMIT 50`)
            .all(`%${query}%`);
        return rows;
    }
    async findAllCatalog() {
        if (!this.catalogDb) {
            return [];
        }
        return this.catalogDb
            .prepare(`SELECT id, name, calories_per_100g as caloriesPer100g, unit
         FROM food_catalog
         ORDER BY name ASC`)
            .all();
    }
    async findCatalogByName(name) {
        if (!this.catalogDb) {
            return null;
        }
        const row = this.catalogDb
            .prepare(`SELECT id, name, calories_per_100g as caloriesPer100g, unit
         FROM food_catalog
         WHERE LOWER(name) = LOWER(?)
         LIMIT 1`)
            .get(name);
        return row ?? null;
    }
    seedCatalog(items) {
        if (!this.catalogDb)
            return;
        const count = this.catalogDb
            .prepare('SELECT COUNT(*) as total FROM food_catalog')
            .get();
        if (count.total > 0) {
            return;
        }
        const insert = this.catalogDb.prepare(`INSERT INTO food_catalog (name, calories_per_100g, unit) VALUES (?, ?, ?)`);
        const tx = this.catalogDb.transaction((rows) => {
            for (const item of rows) {
                insert.run(item.name, item.caloriesPer100g, item.unit);
            }
        });
        tx(items);
    }
};
exports.SqliteFoodRepository = SqliteFoodRepository;
exports.SqliteFoodRepository = SqliteFoodRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(food_entity_1.FoodEntryEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SqliteFoodRepository);
//# sourceMappingURL=sqlite-food.repository.js.map