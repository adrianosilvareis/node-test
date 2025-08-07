import { UserDatabase } from './database/user.database';
import { UserService } from './services/user.service';

export function buildUserService() {
  const database = new UserDatabase();
  return new UserService(database);
}