import { Role } from "./role";

export class User {
  id?: number;
  username: string;
  password?: string;
  role?: Role;
  token?: string;
  status?: string;
  constructor(username, token, role, status) {
    this.username = username;
    this.token = token;
    this.role = role;
    this.status = status;
  }
}
