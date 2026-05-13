import prisma from "../lib/prisma.js";
import { BaseRepository } from "./BaseRepository.js";

class PatientDoctorMappingRepository extends BaseRepository {
  constructor() {
    super(prisma.patientDoctorMapping);
  }

  async findAllByPatientId(patientId) {
    return this.findAll({ patientId });
  }

  async findOneByPatientAndDoctor(patientId, doctorId) {
    return this.findOne({ patientId, doctorId });
  }

  async findByDoctorId(doctorId) {
    return this.findAll({ doctorId });
  }

  async deleteByPatientAndDoctor(patientId, doctorId) {
    return this.model.deleteMany({ where: { patientId, doctorId } });
  }
}

export const mappingRepository = new PatientDoctorMappingRepository();
