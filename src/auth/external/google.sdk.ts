export interface GoogleSignInResponse {
  idToken: string;
  sub: string;
  email: string;
}

export const GoogleSDK = {
  async signIn(_params: {
    clientId?: string;
    scope: string;
    idToken?: string;
  }): Promise<GoogleSignInResponse> {
    return {
      idToken: _params.idToken ?? 'mock-google-id-token',
      sub: 'google-user-id',
      email: 'user@gmail.com',
    };
  },
};
