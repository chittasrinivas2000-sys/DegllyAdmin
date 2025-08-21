export interface IUsers {
  name: string;
  email: string;
  password: string;
  role: string;
  avatar?: string;
  profile?: string;
  code?: string;
  position?: string;
}

export interface IUsersDoc extends IUsers {
  id: string;
}

export interface IUsersUpdate {
  id: number;
  users: IUsers;
}
