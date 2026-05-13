# HealthCare-Backend

## Project Description
HealthCare-Backend is a comprehensive Node.js-based backend application designed to manage doctor-patient relationships. It provides robust APIs for user authentication, doctor and patient management, and mapping between doctors and patients. The project follows a modular structure with controllers, services, repositories, and routes for better maintainability and scalability.

## Features
- **User Authentication**: Secure login and registration functionality.
- **CRUD Operations**: Full CRUD support for managing doctors and patients.
- **Doctor-Patient Mapping**: APIs to map doctors to patients and retrieve mappings.
- **Middleware**: Authentication, validation, and centralized error handling.
- **Single-process Server**: Simple, easy-to-debug single-process architecture.
- **Database Integration**: Prisma ORM for database management with support for migrations and relationships.
- **Repository Pattern**: Dedicated data access layer separating business logic from database operations.
- **Standardized Responses**: Helper libraries for consistent API responses.
- **Environment Configuration**: Supports `.env` files for environment-specific configurations.

## Project Structure
```
app.js
package.json
README.md
server.js
.env
prisma/
    schema.prisma
    migrations/
        migration_lock.toml
        202605131530_init/
            migration.sql
controllers/
    auth.controller.js
    doctor.controller.js
    patient.controller.js
    patient-doctor-map.controller.js
repositories/
    BaseRepository.js
    DoctorRepository.js
    PatientDoctorMappingRepository.js
    PatientRepository.js
    UserRepository.js
    index.js
services/
    auth.service.js
    doctor.service.js
    patient.service.js
    patient-doctor-map.service.js
routes/
    auth.route.js
    doctor.route.js
    patient.route.js
    patient-doctor-map.route.js
lib/
    prisma.js
    responseHelper.js
middleware/
    authMiddleware.js
    errorHandler.js
    validation.js
```

## Prerequisites
- Node.js (v18 or higher)
- npm (v6 or higher)
- PostgreSQL database

## Setup Instructions
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd HealthCare-backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure the database:
   - Copy `.env` and set your `DATABASE_URL`:
     ```
     DATABASE_URL="postgresql://postgres:password@localhost:5432/healthcare_backend_dev"
     ```

4. Run database migrations:
   ```bash
   npx prisma migrate dev
   ```

5. Start the server:
   ```bash
   npm run dev
   ```

6. The server will run on `http://localhost:3000` by default.

## API Endpoints
### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Patients
- `GET /api/patients` - Get all patients
- `POST /api/patients` - Add a new patient
- `GET /api/patients/:id` - Get patient by ID
- `PUT /api/patients/:id` - Update patient details
- `DELETE /api/patients/:id` - Delete a patient

### Doctors
- `GET /api/doctors` - Get all doctors
- `POST /api/doctors` - Add a new doctor
- `GET /api/doctors/:id` - Get doctor by ID
- `PUT /api/doctors/:id` - Update doctor details
- `DELETE /api/doctors/:id` - Delete a doctor

### Doctor-Patient Mapping
- `POST /api/mappings` - Map a doctor to a patient
- `GET /api/mappings` - Get all mappings
- `GET /api/mappings/:patientId` - Get doctors for a patient
- `DELETE /api/mappings/:id` - Remove a doctor from a patient

## Database Migrations
All schema changes are tracked as versioned migration files in `prisma/migrations/`.

- Create a new migration after schema changes:
  ```bash
  npx prisma migrate dev --name <description>
  ```
- Apply migrations in production:
  ```bash
  npx prisma migrate deploy
  ```
- Reset the database (development):
  ```bash
  npx prisma migrate reset
  ```

## Middleware
- `authMiddleware.js` - Handles JWT authentication
- `validation.js` - Validates request payloads using Zod
- `errorHandler.js` - Centralized error handling

## Helper Libraries
- `responseHelper.js` - Standardized API responses
- `prisma.js` - Prisma client singleton

## Deployment
- **Development Mode**: Run the server using `npm run dev`.
- **Production Mode**: Ensure `NODE_ENV` is set to `production`.

## Contributing
Contributions are welcome! Please follow these steps:
1. Fork the repository.
2. Create a new branch for your feature or bug fix.
3. Commit your changes and push the branch.
4. Submit a pull request.

## License
This project is licensed under the MIT License.
