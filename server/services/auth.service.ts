import bcrypt from "bcryptjs";
import * as usersRepository from "../repositories/users.repository.ts";
import type { User } from "../types/user.ts";

export async function register(email: string, password: string): Promise<User | null> {
  const displayName = email.split("@")[0];
  const passwordHash = await bcrypt.hash(password, 10);

  return usersRepository.insert(email, displayName, passwordHash);
}
