export interface GoogleSignInResponse {
    idToken: string;
    sub: string;
    email: string;
}
export declare const GoogleSDK: {
    signIn(_params: {
        clientId?: string;
        scope: string;
        idToken?: string;
    }): Promise<GoogleSignInResponse>;
};
