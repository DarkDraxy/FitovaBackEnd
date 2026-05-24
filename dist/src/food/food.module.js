"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FoodModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const food_controller_1 = require("./food.controller");
const food_service_1 = require("./food.service");
const sqlite_food_repository_1 = require("./repositories/sqlite-food.repository");
const food_entity_1 = require("./entities/food.entity");
const progress_module_1 = require("../progress/progress.module");
const auth_module_1 = require("../auth/auth.module");
let FoodModule = class FoodModule {
};
exports.FoodModule = FoodModule;
exports.FoodModule = FoodModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([food_entity_1.FoodEntryEntity]),
            (0, common_1.forwardRef)(() => progress_module_1.ProgressModule),
            auth_module_1.AuthModule,
        ],
        controllers: [food_controller_1.FoodController],
        providers: [
            food_service_1.FoodService,
            sqlite_food_repository_1.SqliteFoodRepository,
            {
                provide: 'IFoodRepository',
                useExisting: sqlite_food_repository_1.SqliteFoodRepository,
            },
        ],
        exports: [food_service_1.FoodService, 'IFoodRepository', sqlite_food_repository_1.SqliteFoodRepository],
    })
], FoodModule);
//# sourceMappingURL=food.module.js.map