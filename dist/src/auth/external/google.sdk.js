"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoogleSDK = void 0;
exports.GoogleSDK = {
    async signIn(_params) {
        return {
            idToken: _params.idToken ?? 'mock-google-id-token',
            sub: 'google-user-id',
            email: 'user@gmail.com',
        };
    },
};
//# sourceMappingURL=google.sdk.js.map