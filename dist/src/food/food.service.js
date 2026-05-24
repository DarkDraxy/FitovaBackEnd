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
exports.FoodService = void 0;
const common_1 = require("@nestjs/common");
const progress_service_1 = require("../progress/progress.service");
const validation_exception_1 = require("../common/exceptions/validation.exception");
const not_found_exception_1 = require("../common/exceptions/not-found.exception");
let FoodService = class FoodService {
    constructor(foodRepo, progressService) {
        this.foodRepo = foodRepo;
        this.progressService = progressService;
    }
    async register(data, userId) {
        this.validate(data);
        const calories = await this.estimateCalories(data.name, data.quantity, data.unit);
        const food = await this.foodRepo.save({
            ...data,
            userId,
            calories,
            createdAt: new Date(),
        });
        this.progressService.notify(userId);
        return food;
    }
    async findByUser(userId, query) {
        if (query?.startDate || query?.endDate) {
            const startDate = query.startDate ?? '1970-01-01';
            const endDate = query.endDate ?? new Date().toISOString().split('T')[0];
            if (startDate > endDate) {
                throw new validation_exception_1.ValidationException('Rango de fechas inválido (RN-17)');
            }
            return this.foodRepo.findByUserAndDateRange(userId, startDate, endDate);
        }
        return this.foodRepo.findByUser(userId);
    }
    async findById(id, userId) {
        const food = await this.foodRepo.findById(id);
        if (!food || food.userId !== userId) {
            throw new not_found_exception_1.NotFoundException('Alimento no encontrado (RN-14)');
        }
        return food;
    }
    async search(query) {
        if (!query || query.trim().length < 2) {
            throw new validation_exception_1.ValidationException('Ingresa al menos 2 caracteres para buscar');
        }
        const results = await this.foodRepo.searchLocal(query.trim());
        return {
            results: results.map((item) => this.toCatalogResponse(item)),
            ...(results.length === 0 ? { message: 'Sin resultados' } : {}),
        };
    }
    async getCatalog() {
        const items = await this.foodRepo.findAllCatalog();
        return items.map((item) => this.toCatalogResponse(item));
    }
    async update(id, data, userId) {
        const food = await this.foodRepo.findById(id);
        if (!food || food.userId !== userId) {
            throw new validation_exception_1.ValidationException('No autorizado o alimento no encontrado (RN-14)');
        }
        const calories = data.name && data.quantity && data.unit
            ? await this.estimateCalories(data.name, data.quantity, data.unit)
            : undefined;
        await this.foodRepo.update(id, { ...data, ...(calories !== undefined ? { calories } : {}) });
        this.progressService.notify(userId);
        return this.foodRepo.findById(id);
    }
    async delete(id, userId) {
        const food = await this.foodRepo.findById(id);
        if (!food || food.userId !== userId) {
            throw new validation_exception_1.ValidationException('No autorizado o alimento no encontrado (RN-14)');
        }
        await this.foodRepo.delete(id);
        this.progressService.notify(userId);
    }
    toCatalogResponse(item) {
        return {
            id: item.id,
            name: item.name,
            calories: item.caloriesPer100g,
            caloriesPer100g: item.caloriesPer100g,
            unit: item.unit,
            servingSize: `100 ${item.unit}`,
        };
    }
    async estimateCalories(name, quantity, unit) {
        const catalogItem = await this.foodRepo.findCatalogByName(name);
        if (!catalogItem) {
            return undefined;
        }
        if (unit.toLowerCase() === catalogItem.unit.toLowerCase() || unit === 'g' || unit === 'ml') {
            return Math.round((quantity / 100) * catalogItem.caloriesPer100g);
        }
        return Math.round((quantity / 100) * catalogItem.caloriesPer100g);
    }
    validate(data) {
        if (!data.name || !data.mealTime) {
            throw new validation_exception_1.ValidationException('Nombre y horario son obligatorios (RN-12)');
        }
        if (data.quantity <= 0) {
            throw new validation_exception_1.ValidationException('La cantidad debe ser un valor positivo (RN-13)');
        }
    }
};
exports.FoodService = FoodService;
exports.FoodService = FoodService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('IFoodRepository')),
    __metadata("design:paramtypes", [Object, progress_service_1.ProgressService])
], FoodService);
//# sourceMappingURL=food.service.js.map