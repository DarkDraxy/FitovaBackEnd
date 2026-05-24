export interface MetaAuthResponse {
  accessToken: string;
  userId: string;
  email?: string;
}

export const MetaSDK = {
  async authenticate(_params: {
    appId?: string;
    permissions: string[];
    accessToken?: string;
  }): Promise<MetaAuthResponse> {
    return {
      accessToken: _params.accessToken ?? 'mock-meta-access-token',
      userId: 'meta-user-id',
      email: 'user@meta.com',
    };
  },
};
