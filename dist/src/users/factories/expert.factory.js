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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpertFactory = void 0;
const common_1 = require("@nestjs/common");
const user_factory_1 = require("./user.factory");
const nutritionist_entity_1 = require("../entities/nutritionist.entity");
const trainer_entity_1 = require("../entities/trainer.entity");
const admin_notification_service_1 = require("../../common/services/admin-notification.service");
const user_repository_1 = require("../repositories/user.repository");
let ExpertFactory = class ExpertFactory extends user_factory_1.UserFactory {
    constructor(userRepo, adminNotification) {
        super(userRepo);
        this.adminNotification = adminNotification;
    }
    create(data) {
        const expert = data.role === 'nutricionista'
            ? new nutritionist_entity_1.Nutricionista({ ...data, status: 'pendiente_verificacion' })
            : new trainer_entity_1.Entrenador({ ...data, status: 'pendiente_verificacion' });
        this.adminNotification.notifyPendingVerification(expert);
        return expert;
    }
};
exports.ExpertFactory = ExpertFactory;
exports.ExpertFactory = ExpertFactory = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [user_repository_1.UserRepository,
        admin_notification_service_1.AdminNotificationService])
], ExpertFactory);
//# sourceMappingURL=expert.factory.js.map