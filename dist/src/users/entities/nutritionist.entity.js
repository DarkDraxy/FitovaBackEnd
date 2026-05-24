"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Nutricionista = void 0;
const uuid_1 = require("uuid");
class Nutricionista {
    constructor(data) {
        this.id = data.id ?? (0, uuid_1.v4)();
        this.email = data.email;
        this.passwordHash = data.passwordHash;
        this.role = 'nutricionista';
        this.status = data.status ?? 'pendiente_verificacion';
        this.permissions = data.permissions ?? ['read:own', 'write:own'];
        this.authProvider = data.authProvider ?? 'email';
        this.name = data.name;
        this.createdAt = data.createdAt ?? new Date();
    }
}
exports.Nutricionista = Nutricionista;
//# sourceMappingURL=nutritionist.entity.js.map