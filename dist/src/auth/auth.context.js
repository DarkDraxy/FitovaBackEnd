"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthContext = void 0;
const common_1 = require("@nestjs/common");
let AuthContext = class AuthContext {
    constructor() {
        this.strategy = null;
    }
    setStrategy(strategy) {
        this.strategy = strategy;
    }
    async execute(credentials) {
        if (!this.strategy) {
            throw new Error('No se ha configurado una estrategia de autenticación');
        }
        return this.strategy.login(credentials);
    }
};
exports.AuthContext = AuthContext;
exports.AuthContext = AuthContext = __decorate([
    (0, common_1.Injectable)()
], AuthContext);
//# sourceMappingURL=auth.context.js.map