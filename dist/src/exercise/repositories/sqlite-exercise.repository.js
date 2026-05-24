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
exports.SQLiteExerciseRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const exercise_entity_1 = require("../entities/exercise.entity");
let SQLiteExerciseRepository = class SQLiteExerciseRepository {
    constructor(orm) {
        this.orm = orm;
    }
    toDomain(entity) {
        return {
            id: entity.id,
            userId: entity.userId,
            name: entity.name,
            weight: entity.weight,
            sets: entity.sets,
            reps: entity.reps,
            durationMinutes: entity.durationMinutes,
            date: entity.date,
            notes: entity.notes,
            createdAt: entity.createdAt,
        };
    }
    async save(data) {
        const saved = await this.orm.save(data);
        return this.toDomain(saved);
    }
    async findByUser(userId) {
        const entities = await this.orm.find({
            where: { userId },
            order: { createdAt: 'DESC' },
        });
        return entities.map((e) => this.toDomain(e));
    }
    async findById(id) {
        const entity = await this.orm.findOneBy({ id });
        return entity ? this.toDomain(entity) : null;
    }
    async findByUserAndDateRange(userId, startDate, endDate) {
        const entities = await this.orm
            .createQueryBuilder('exercise')
            .where('exercise.userId = :userId', { userId })
            .andWhere('exercise.date >= :startDate', { startDate })
            .andWhere('exercise.date <= :endDate', { endDate })
            .orderBy('exercise.date', 'DESC')
            .getMany();
        return entities.map((e) => this.toDomain(e));
    }
    async update(id, data) {
        await this.orm.update(id, data);
    }
    async delete(id) {
        await this.orm.delete(id);
    }
};
exports.SQLiteExerciseRepository = SQLiteExerciseRepository;
exports.SQLiteExerciseRepository = SQLiteExerciseRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(exercise_entity_1.ExerciseEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SQLiteExerciseRepository);
//# sourceMappingURL=sqlite-exercise.repository.js.map