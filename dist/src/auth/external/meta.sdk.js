"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetaSDK = void 0;
exports.MetaSDK = {
    async authenticate(_params) {
        return {
            accessToken: _params.accessToken ?? 'mock-meta-access-token',
            userId: 'meta-user-id',
            email: 'user@meta.com',
        };
    },
};
//# sourceMappingURL=meta.sdk.js.map