import { doctorRepository } from "../repositories/index.js";

export class DoctorService {

    async create(user, doctorData) {
        try {
            const existingDoctor = await doctorRepository.findByEmailAndUser(doctorData.email, user.id)
            if (existingDoctor) {
                throw new Error('Doctor already exists');
            }
            const doctor = await doctorRepository.create({ userId: user.id, ...doctorData })
            return doctor;
        } catch (error) {
            console.error("Error in doctor creation:", error.message);
            throw error;
        }
    }

    async findAll(user) {
        try {
            return await doctorRepository.findAllByUser(user.id)
        } catch (error) {
            console.error("Error in doctor creation:", error.message);
            throw error;
        }
    }

    async findOne(user, doctorId) {
        try {
            const doctor = await doctorRepository.findByIdAndUser(doctorId, user.id);
            if (!doctor) {
                throw new Error('Doctor doesnot exist');
            }
            return doctor;
        } catch (error) {
            console.log("Error while finding a doctor", error.message);
            throw error;
        }
    }

    async updateOne(user, doctorData, doctorId) {
        try {
            const doctor = await doctorRepository.updateByIdAndUser(doctorId, user.id, doctorData);
            if (!doctor) {
                throw new Error('Doctor doesnot exist');
            }
            return doctor;
        } catch (error) {
            console.log('Error while updating doctor information', error);
             if (error.code === 'P2002') {
                throw new Error('Email already exists');
            }
            throw error;
        }
    }

    async deleteOne(user, doctorId) {
        try {
            const result = await doctorRepository.deleteByIdAndUser(doctorId, user.id);
            if (!result) {
                throw new Error('Doctor Doesnot exist');
            }
        } catch (error) {
            console.log('Error while deleting a doctor', error.message);
            throw error;
        }
    }
}
