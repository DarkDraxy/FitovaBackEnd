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
exports.ProgressService = void 0;
const common_1 = require("@nestjs/common");
const user_repository_1 = require("../users/repositories/user.repository");
const metrics_repository_1 = require("./repositories/metrics.repository");
const calories_repository_1 = require("./repositories/calories.repository");
const dashboard_view_observer_1 = require("./observers/dashboard-view.observer");
const report_service_observer_1 = require("./observers/report-service.observer");
const validation_exception_1 = require("../common/exceptions/validation.exception");
let ProgressService = class ProgressService {
    constructor(userReader, exerciseRepo, foodRepo, metricsRepo, caloriesRepo, dashboardObserver, reportObserver) {
        this.userReader = userReader;
        this.exerciseRepo = exerciseRepo;
        this.foodRepo = foodRepo;
        this.metricsRepo = metricsRepo;
        this.caloriesRepo = caloriesRepo;
        this.dashboardObserver = dashboardObserver;
        this.reportObserver = reportObserver;
        this.observers = [];
    }
    onModuleInit() {
        this.subscribe(this.dashboardObserver);
        this.subscribe(this.reportObserver);
    }
    subscribe(observer) {
        this.observers.push(observer);
    }
    unsubscribe(observer) {
        this.observers = this.observers.filter((o) => o !== observer);
    }
    notify(userId) {
        this.observers.forEach((observer) => observer.update(userId));
    }
    async getDashboardMetrics(userId) {
        const user = await this.userReader.findById(userId);
        if (!user) {
            throw new validation_exception_1.ValidationException('Usuario no encontrado');
        }
        const exercises = await this.exerciseRepo.findByUser(userId);
        const foods = await this.foodRepo.findByUser(userId);
        const today = new Date().toISOString().split('T')[0];
        const todayFoods = foods.filter((food) => food.createdAt && this.toDateKey(food.createdAt) === today);
        const todayCalories = todayFoods.reduce((sum, food) => sum + (food.calories ?? 0), 0);
        this.metricsRepo.setExerciseCount(userId, exercises.length);
        this.metricsRepo.setFoodCount(userId, foods.length);
        const storedMetrics = this.metricsRepo.getMetrics(userId);
        const storedCalories = this.caloriesRepo.getDailySummary(userId);
        return {
            todayCalories,
            todayProtein: storedCalories.protein,
            todayCarbs: storedCalories.carbs,
            todayFat: storedCalories.fat,
            totalSessions: exercises.length,
            totalExercises: exercises.length,
            totalFoodEntries: foods.length,
            recentExercises: exercises.slice(0, 5),
            recentFoods: foods.slice(0, 5),
            metrics: {
                ...storedMetrics,
                totalCalories: todayCalories,
            },
            calories: {
                totalCalories: todayCalories,
                protein: storedCalories.protein,
                carbs: storedCalories.carbs,
                fat: storedCalories.fat,
                lastUpdated: storedCalories.lastUpdated,
            },
        };
    }
    async getFilteredHistory(userId, query) {
        const startDate = query.startDate ?? new Date(0).toISOString().split('T')[0];
        const endDate = query.endDate ?? new Date().toISOString().split('T')[0];
        if (startDate > endDate) {
            throw new validation_exception_1.ValidationException('Rango de fechas inválido (RN-17)');
        }
        const exercises = await this.exerciseRepo.findByUserAndDateRange(userId, startDate, endDate);
        const foods = await this.foodRepo.findByUserAndDateRange(userId, startDate, endDate);
        return {
            exercises,
            foods,
            metrics: {
                exerciseCount: exercises.length,
                foodCount: foods.length,
                totalSessions: exercises.length,
            },
        };
    }
    toDateKey(date) {
        return date.toISOString().split('T')[0];
    }
};
exports.ProgressService = ProgressService;
exports.ProgressService = ProgressService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)('IExerciseRepository')),
    __param(2, (0, common_1.Inject)('IFoodRepository')),
    __metadata("design:paramtypes", [user_repository_1.UserRepository, Object, Object, metrics_repository_1.MetricsRepository,
        calories_repository_1.CaloriesRepository,
        dashboard_view_observer_1.DashboardViewObserver,
        report_service_observer_1.ReportServiceObserver])
], ProgressService);
//# sourceMappingURL=progress.service.js.map