"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const common_module_1 = require("./common/common.module");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const exercise_module_1 = require("./exercise/exercise.module");
const food_module_1 = require("./food/food.module");
const progress_module_1 = require("./progress/progress.module");
const user_entity_1 = require("./users/entities/user.entity");
const session_entity_1 = require("./auth/entities/session.entity");
const exercise_entity_1 = require("./exercise/entities/exercise.entity");
const food_entity_1 = require("./food/entities/food.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    type: 'postgres',
                    host: config.get('DB_HOST', 'localhost'),
                    port: config.get('DB_PORT', 5432),
                    username: config.get('DB_USERNAME', 'fitova'),
                    password: config.get('DB_PASSWORD', 'fitova_secret'),
                    database: config.get('DB_DATABASE', 'fitova_db'),
                    entities: [
                        user_entity_1.UserEntity,
                        user_entity_1.PasswordResetTokenEntity,
                        session_entity_1.SessionEntity,
                        exercise_entity_1.ExerciseEntity,
                        food_entity_1.FoodEntryEntity,
                    ],
                    synchronize: true,
                }),
            }),
            common_module_1.CommonModule,
            users_module_1.UsersModule,
            auth_module_1.AuthModule,
            exercise_module_1.ExerciseModule,
            food_module_1.FoodModule,
            progress_module_1.ProgressModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map