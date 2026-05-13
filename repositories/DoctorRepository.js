import prisma from "../lib/prisma.js";
import { BaseRepository } from "./BaseRepository.js";

class DoctorRepository extends BaseRepository {
  constructor() {
    super(prisma.doctor);
  }

  async findByEmailAndUser(email, userId) {
    return this.findOne({ email, userId });
  }

  async findAllByUser(userId) {
    return this.findAll({ userId });
  }

  async findByIdAndUser(id, userId) {
    return this.findOne({ id, userId });
  }

  async updateByIdAndUser(id, userId, data) {
    const doctor = await this.findByIdAndUser(id, userId);
    if (!doctor) return null;
    return this.update({ id }, data);
  }

  async deleteByIdAndUser(id, userId) {
    const doctor = await this.findByIdAndUser(id, userId);
    if (!doctor) return null;
    return this.delete({ id });
  }
}

export const doctorRepository = new DoctorRepository();
