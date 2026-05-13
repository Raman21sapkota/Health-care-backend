import { patientRepository } from "../repositories/index.js";

export class PatientService {

    async create(user, patientData) {
        try {
            const existingPatient = await patientRepository.findByEmailAndUser(patientData.email, user.id)
            if (existingPatient) {
                throw new Error('Patient already exists');
            }
            const patient = await patientRepository.create({ userId: user.id, ...patientData })
            return patient;
        } catch (error) {
            console.error("Error in patient creation:", error.message);
            throw error;
        }
    }

    async findAll(user) {
        try {
            return await patientRepository.findAllByUser(user.id)
        } catch (error) {
            console.error("Error in patient creation:", error.message);
            throw error;
        }
    }

    async findOne(user, patientId) {
        try {
            const patient = await patientRepository.findByIdAndUser(patientId, user.id);
            if (!patient) {
                throw new Error('Patient doesnot exist');
            }
            return patient;
        } catch (error) {
            console.log("Error while finding a patient", error.message);
            throw error;
        }
    }

    async updateOne(user, patientData, patientId) {
        try {
            const patient = await patientRepository.updateByIdAndUser(patientId, user.id, patientData);
            if (!patient) {
                throw new Error('Patient Doesnot exist');
            }
            return patient;
        } catch (error) {
            console.log('Error while updating patient information', error)
            if (error.code === 'P2002') {
                throw new Error('Email already exists');
            }
            throw error;
        }
    }

    async deleteOne(user, patientId) {
        try {
            const result = await patientRepository.deleteByIdAndUser(patientId, user.id);
            if (!result) {
                throw new Error("Patient doesnot exist");
            }
        } catch (error) {
            console.log('Error while deleting a patient', error.message);
            throw error;
        }
    }
}
