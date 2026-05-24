export interface MetaAuthResponse {
    accessToken: string;
    userId: string;
    email?: string;
}
export declare const MetaSDK: {
    authenticate(_params: {
        appId?: string;
        permissions: string[];
        accessToken?: string;
    }): Promise<MetaAuthResponse>;
};
