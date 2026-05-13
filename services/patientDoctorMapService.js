import { patientRepository, doctorRepository, mappingRepository } from "../repositories/index.js";

export class PatientToDoctorMapService {

    async assign(user, credentials) {
        try {
            const patient = await patientRepository.findByIdAndUser(credentials.patientId, user.id)
            if (!patient) {
                throw new Error("Patient doesnot exist");
            }
            const doctor = await doctorRepository.findByIdAndUser(credentials.doctorId, user.id)
            if (!doctor) {
                throw new Error("Doctor doesnot exist");
            }
            const patientToDoctorMap = await mappingRepository.create({
                patientId: credentials.patientId,
                doctorId: credentials.doctorId,
                notes: credentials.notes
            })
            return patientToDoctorMap;
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    async findAllMappings(user) {
        try {
            const allMappings = await mappingRepository.findAll({})
            const filtered = []
            for (const mapping of allMappings) {
                const patient = await patientRepository.findByIdAndUser(mapping.patientId, user.id)
                if (patient) {
                    filtered.push(mapping)
                }
            }
            return filtered;
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    async findAllDoctors(user, patientId) {
        try {
            const patient = await patientRepository.findByIdAndUser(patientId, user.id);
            if (!patient) {
                throw new Error("Patient doesnot exist");
            }

            const doctors = await mappingRepository.findAllByPatientId(patientId)
            const filtered = []
            for (const mapping of doctors) {
                const pat = await patientRepository.findByIdAndUser(mapping.patientId, user.id)
                if (pat) {
                    filtered.push(mapping)
                }
            }
            return filtered;
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    async removeDoctor(user, patientId, doctorId) {
        try {
            const patient = await patientRepository.findByIdAndUser(patientId, user.id);
            if (!patient) {
                throw new Error("Patient doesnot exist");
            }
            const mapping = await mappingRepository.findOneByPatientAndDoctor(patientId, doctorId);
            if (!mapping) {
                throw new Error("Mapping doesnot exist");
            }
            await mappingRepository.delete({ id: mapping.id })
        } catch (error) {
            console.error(error);
            throw error;
        }
    }
}
