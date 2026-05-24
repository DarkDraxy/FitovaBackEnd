"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserFactory = void 0;
class UserFactory {
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    async register(data) {
        const user = this.create(data);
        return this.userRepo.save(user);
    }
}
exports.UserFactory = UserFactory;
//# sourceMappingURL=user.factory.js.map