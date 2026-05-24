"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CaloriesRepository = void 0;
const common_1 = require("@nestjs/common");
let CaloriesRepository = class CaloriesRepository {
    constructor() {
        this.store = new Map();
    }
    rebuildDailySummary(userId) {
        const current = this.store.get(userId) ?? {
            totalCalories: 0,
            protein: 0,
            carbs: 0,
            fat: 0,
            lastUpdated: new Date(),
        };
        current.totalCalories += 100;
        current.lastUpdated = new Date();
        this.store.set(userId, current);
    }
    getDailySummary(userId) {
        return (this.store.get(userId) ?? {
            totalCalories: 0,
            protein: 0,
            carbs: 0,
            fat: 0,
            lastUpdated: new Date(),
        });
    }
};
exports.CaloriesRepository = CaloriesRepository;
exports.CaloriesRepository = CaloriesRepository = __decorate([
    (0, common_1.Injectable)()
], CaloriesRepository);
//# sourceMappingURL=calories.repository.js.map