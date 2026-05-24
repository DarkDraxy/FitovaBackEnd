"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProgressModule = void 0;
const common_1 = require("@nestjs/common");
const progress_controller_1 = require("./progress.controller");
const progress_service_1 = require("./progress.service");
const metrics_repository_1 = require("./repositories/metrics.repository");
const calories_repository_1 = require("./repositories/calories.repository");
const dashboard_view_observer_1 = require("./observers/dashboard-view.observer");
const report_service_observer_1 = require("./observers/report-service.observer");
const users_module_1 = require("../users/users.module");
const exercise_module_1 = require("../exercise/exercise.module");
const food_module_1 = require("../food/food.module");
const auth_module_1 = require("../auth/auth.module");
let ProgressModule = class ProgressModule {
};
exports.ProgressModule = ProgressModule;
exports.ProgressModule = ProgressModule = __decorate([
    (0, common_1.Module)({
        imports: [
            users_module_1.UsersModule,
            (0, common_1.forwardRef)(() => exercise_module_1.ExerciseModule),
            (0, common_1.forwardRef)(() => food_module_1.FoodModule),
            auth_module_1.AuthModule,
        ],
        controllers: [progress_controller_1.ProgressController],
        providers: [
            progress_service_1.ProgressService,
            metrics_repository_1.MetricsRepository,
            calories_repository_1.CaloriesRepository,
            dashboard_view_observer_1.DashboardViewObserver,
            report_service_observer_1.ReportServiceObserver,
        ],
        exports: [progress_service_1.ProgressService],
    })
], ProgressModule);
//# sourceMappingURL=progress.module.js.map