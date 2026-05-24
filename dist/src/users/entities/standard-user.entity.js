"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioFinal = void 0;
const uuid_1 = require("uuid");
class UsuarioFinal {
    constructor(data) {
        this.id = data.id ?? (0, uuid_1.v4)();
        this.email = data.email;
        this.passwordHash = data.passwordHash;
        this.role = data.role;
        this.status = data.status ?? 'activo';
        this.permissions = data.permissions ?? ['read:own', 'write:own'];
        this.authProvider = data.authProvider ?? 'email';
        this.name = data.name;
        this.createdAt = data.createdAt ?? new Date();
    }
}
exports.UsuarioFinal = UsuarioFinal;
//# sourceMappingURL=standard-user.entity.js.map