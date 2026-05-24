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
exports.ExerciseService = void 0;
const common_1 = require("@nestjs/common");
const progress_service_1 = require("../progress/progress.service");
const validation_exception_1 = require("../common/exceptions/validation.exception");
const not_found_exception_1 = require("../common/exceptions/not-found.exception");
let ExerciseService = class ExerciseService {
    constructor(exerciseRepo, progressService) {
        this.exerciseRepo = exerciseRepo;
        this.progressService = progressService;
    }
    async save(data, userId) {
        this.validate(data);
        const exercise = await this.exerciseRepo.save({ ...data, userId });
        this.progressService.notify(userId);
        return exercise;
    }
    async findByUser(userId, query) {
        if (query?.startDate || query?.endDate) {
            const startDate = query.startDate ?? '1970-01-01';
            const endDate = query.endDate ?? new Date().toISOString().split('T')[0];
            if (startDate > endDate) {
                throw new validation_exception_1.ValidationException('Rango de fechas inválido (RN-17)');
            }
            return this.exerciseRepo.findByUserAndDateRange(userId, startDate, endDate);
        }
        return this.exerciseRepo.findByUser(userId);
    }
    async findById(id, userId) {
        const exercise = await this.exerciseRepo.findById(id);
        if (!exercise || exercise.userId !== userId) {
            throw new not_found_exception_1.NotFoundException('Ejercicio no encontrado (RN-09)');
        }
        return exercise;
    }
    async update(id, data, userId) {
        const exercise = await this.exerciseRepo.findById(id);
        if (!exercise || exercise.userId !== userId) {
            throw new validation_exception_1.ValidationException('No autorizado o ejercicio no encontrado (RN-09)');
        }
        await this.exerciseRepo.update(id, data);
        this.progressService.notify(userId);
        return this.exerciseRepo.findById(id);
    }
    async delete(id, userId) {
        const exercise = await this.exerciseRepo.findById(id);
        if (!exercise || exercise.userId !== userId) {
            throw new validation_exception_1.ValidationException('No autorizado o ejercicio no encontrado (RN-09)');
        }
        await this.exerciseRepo.delete(id);
        this.progressService.notify(userId);
    }
    validate(data) {
        if (!data.name || !data.date) {
            throw new validation_exception_1.ValidationException('Nombre y fecha son obligatorios (RN-07)');
        }
        if (data.sets <= 0 || data.reps <= 0 || data.weight <= 0) {
            throw new validation_exception_1.ValidationException('Peso, series y repeticiones deben ser positivos (RN-08)');
        }
    }
};
exports.ExerciseService = ExerciseService;
exports.ExerciseService = ExerciseService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('IExerciseRepository')),
    __metadata("design:paramtypes", [Object, progress_service_1.ProgressService])
], ExerciseService);
//# sourceMappingURL=exercise.service.js.map