export interface AuthStateBase {
  auth: AuthState;
}

export interface AuthState {
  user: IAuthUser | null;
  tokens: IAuthToken | null;
}

export interface IAuthUser {
  id: string;
  email: string;
  name: string;
  access: string;
  role: "user" | "admin";
  position: string;
  center: string;
  avatar: string;
  profile?: string;
}

export interface IAuthToken {
  access: IToken;
  refresh: IToken;
}

export interface IToken {
  token: string;
  expires: string;
}
