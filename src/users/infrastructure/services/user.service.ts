import { Pagination } from "../../domain/pagination";
import { User } from "../../domain/user";
import { UserDatabase } from "../database/user.database";

export class UserService {
  constructor(private readonly userDatabase: UserDatabase) {}

  async listAll(pagination: Pagination) {
    const { limit, page } = pagination;
    const offset = page * limit;

    return this.userDatabase.list(limit, offset);
  }

  async create(user: User) {
    this.userDatabase.create(user);
  }
}