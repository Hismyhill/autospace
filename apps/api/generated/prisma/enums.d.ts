export declare const AuthProviderType: {
  readonly GOOGLE: 'GOOGLE'
  readonly CREDENTIALS: 'CREDENTIALS'
}
export type AuthProviderType =
  (typeof AuthProviderType)[keyof typeof AuthProviderType]
