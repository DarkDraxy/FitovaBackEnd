"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Entrenador = void 0;
const uuid_1 = require("uuid");
class Entrenador {
    constructor(data) {
        this.id = data.id ?? (0, uuid_1.v4)();
        this.email = data.email;
        this.passwordHash = data.passwordHash;
        this.role = 'entrenador';
        this.status = data.status ?? 'pendiente_verificacion';
        this.permissions = data.permissions ?? ['read:own', 'write:own'];
        this.authProvider = data.authProvider ?? 'email';
        this.name = data.name;
        this.createdAt = data.createdAt ?? new Date();
    }
}
exports.Entrenador = Entrenador;
//# sourceMappingURL=trainer.entity.js.map