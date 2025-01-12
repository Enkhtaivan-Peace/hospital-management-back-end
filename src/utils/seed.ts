import { faker } from '@faker-js/faker'
import { diagnoseSeeds } from './seeds/diagnoseSeeds'
import { Diagnose } from '../features/diagnose/diagnose.model'
import { patientSeeds } from './seeds/patientSeeds'
import { Patient } from '../features/patient/patient.model'
import { patientToDiagnoses } from './seeds/patientDiagnosesSeeds'
import { PatientDiagnose } from '../features/patientDiagnose/patientDiagnose.models'
import { Admin } from '../features/admin/admin.model'
import { admins } from './seeds/adminSeeds'
import { patientEuropeDiagnoses } from './seeds/patientEuropeDiagnoses'
import { PatientEuropeDiagnose } from '../features/patientEuropeDiagnose/patientEuropeDiagnose.models'
import { DiagnoseEurope } from '../features/diagnoseEurope/diagnoseEurope.model'
import { europeDiagnoses } from './seeds/diagnoseEuropeSeeds'
import { examinations } from './seeds/examinationSeeds'
import { Examination } from '../features/examination/examination.model'
import { tans } from './seeds/tanSeeds'
import { Tan } from '../features/tan/tan.model'
import { tanHistorySeeds } from './seeds/tanHistorySeeds'
import { TanHistory } from '../features/tanHistory/tanHistory.model'
import { servicesSeeds } from './seeds/servicesSeeds'
import { HospitalService } from '../features/hospitalService/hospitalService.model'
// import { User } from "../features/user/user.model";
// import { users } from "./seeds/usersSeeds";

//to avoid eslint no-unused-vars

export function createRandomUser(): any {
    return {
        name: faker.name.fullName(),
        email: faker.internet.email(),
        password: '1234',
    }
}

export function createRandomUsers(numberOfRecords: number): any {
    const users: any = []
    for (let i = 1; i <= numberOfRecords; i++) {
        users.push({ id: i, ...createRandomUser() })
    }
    return users
}

export function createRandomAdmin(): any {
    return {
        name: faker.name.fullName(),
        email: faker.internet.email(),
        password: '1234',
        role: 'editor',
    }
}

export function createRandomAdmins(numberOfRecords: number): any {
    const admins: any = [
        {
            id: 1,
            name: 'Super Admin',
            email: 'admin@gmail.com',
            password: 'admin',
            role: 'super-admin',
        },
    ]
    for (let i = 1; i <= numberOfRecords; i++) {
        admins.push({ id: i + 1, ...createRandomAdmin() })
    }
    return admins
}

export function createRandomCategory(): any {
    return {
        name: faker.commerce.department(),
        slug: faker.lorem.slug(),
        description: faker.lorem.sentences(),
        photo: faker.image.image(),
    }
}

export function createRandomCategories(numberOfRecords: number): any {
    const categories: any = []
    for (let i = 1; i <= numberOfRecords; i++) {
        categories.push({ id: i, ...createRandomCategory() })
    }
    return categories
}

export function createRandomCourse(): any {
    return {
        name: faker.commerce.productName(),
        slug: generateUniqueSlug(),
        code: faker.datatype.number({ min: 100, max: 299000 }),
        initialPrice: faker.datatype.number({ min: 99000, max: 299000 }),
        price: faker.datatype.number({ min: 29000, max: 99000 }),
        seen: faker.datatype.number({ min: 0, max: 1000 }),
        photo: faker.image.image(),
        author: faker.name.fullName(),
        video_length: '37 цаг, 25 минут',
        description: faker.lorem.sentences(),
        purchaseCount: faker.datatype.number({ min: 0, max: 2500 }),
        lessonCount: faker.datatype.number({ min: 0, max: 120 }),
        avgRate: faker.datatype.float({ min: 0, max: 5 }),
        totalRateCount: faker.datatype.number({ min: 0, max: 10 }),
        categoryId: faker.datatype.number({ min: 1, max: 10 }),
        adminId: faker.datatype.number({ min: 1, max: 10 }),
    }
}

export function createRandomCourses(numberOfRecords: number): any {
    const categories: any = []
    for (let i = 1; i <= numberOfRecords; i++) {
        categories.push({ id: i, ...createRandomCourse() })
    }
    return categories
}
export function createRandomTodo(): any {
    return {
        name: faker.commerce.productName(),
        description: faker.lorem.sentences(),
        photo: faker.image.image(),
        isCompleted: false,
    }
}

export function createRandomTodos(numberOfRecords: number): any {
    const todos: any = []
    for (let i = 1; i <= numberOfRecords; i++) {
        todos.push({ id: i, ...createRandomTodo() })
    }
    return todos
}

function generateUniqueSlug() {
    const usedSlugs = new Set()
    let slug
    do {
        slug = faker.lorem.words(2).replace(/\s+/g, '-').toLowerCase()
    } while (usedSlugs.has(slug))
    usedSlugs.add(slug)
    return slug
}

// эхлээд table - үүд sync хийгдсэн байх ёстойг анхаарна уу
// seed хийх үедээ идэвхжүүлж ашиглана уу

export async function runSeeds() {
    // admins.map((admin) => Admin.create(admin));
    // patientSeeds.map((patient) => Patient.create(patient));
    // diagnoseSeeds.map((diagnose) => Diagnose.create(diagnose));
    // europeDiagnoses.map((europediagnose) =>
    //   DiagnoseEurope.create(europediagnose)
    // );
    // patientToDiagnoses.map((patientToDiagnose) =>
    //   PatientDiagnose.create(patientToDiagnose)
    // );
    // patientEuropeDiagnoses.map((patientToEuropeDiagnose) =>
    //   PatientEuropeDiagnose.create(patientToEuropeDiagnose)
    // );
    // examinations.map((examination) => Examination.create(examination));
    // tans.map((tan) => Tan.create(tan));
    // tanHistorySeeds.map((tHistory) => TanHistory.create(tHistory));
    // servicesSeeds.map((service) => HospitalService.create(service));
}
