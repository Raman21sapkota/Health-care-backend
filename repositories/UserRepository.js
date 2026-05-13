import prisma from "../lib/prisma.js";
import { BaseRepository } from "./BaseRepository.js";

class UserRepository extends BaseRepository {
  constructor() {
    super(prisma.user);
  }

  async findByEmail(email) {
    return this.findOne({ email });
  }
}

export const userRepository = new UserRepository();
