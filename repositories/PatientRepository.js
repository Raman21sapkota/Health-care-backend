import prisma from "../lib/prisma.js";
import { BaseRepository } from "./BaseRepository.js";

class PatientRepository extends BaseRepository {
  constructor() {
    super(prisma.patient);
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
    const patient = await this.findByIdAndUser(id, userId);
    if (!patient) return null;
    return this.update({ id }, data);
  }

  async deleteByIdAndUser(id, userId) {
    const patient = await this.findByIdAndUser(id, userId);
    if (!patient) return null;
    return this.delete({ id });
  }
}

export const patientRepository = new PatientRepository();
