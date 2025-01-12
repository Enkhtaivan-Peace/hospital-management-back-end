import { Request, Response } from 'express'
import { prepareRequest } from '../../common/request/request.utils'
import asyncHandler from 'express-async-handler'

import {
    deleteModel,
    getModel,
    getModels,
    saveModel,
    updateModel,
} from '../../utils/crud'

import { HospitalService } from './hospitalService.model'
import { col, fn, literal, Op, Sequelize } from 'sequelize'
import dayjs from 'dayjs'
import { Patient } from '../patient/patient.model'

export const getServices = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const queryOBJ = { ...req.query }

        const { query, paginate } = await prepareRequest(queryOBJ, HospitalService)

        const { data, success, statusCode, message } = await getModels(
            HospitalService,
            query
        )
        const responseData = {
            success,
            message,
            data,
            paginate,
        }
        return res.status(statusCode).json(responseData)
    }
)

export const getServiceById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const { data, success, statusCode } = await getModel(
            HospitalService,
            where
        )
        const message = success
            ? 'Үйлчлүүлэгчийн дэлгэрэнгүй'
            : 'Үйлчлүүлэгчийн дэлгэрэнгүйг авахад алдаа гарлаа!'
        const responseData = { success, message, data }
        return res.status(statusCode).json(responseData)
    }
)

export const addService = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const newPatient = req.body

        const { data, success, statusCode } = await saveModel(
            HospitalService,
            newPatient
        )
        const message = success
            ? 'Үйлчлүүлэгч амжилттай нэмлээ!'
            : 'Үйлчлүүлэгч нэмэх үйлдэл амжилтгүй!'
        const responseData = {
            data,
            message,
            success,
            statusCode,
        }
        return res.status(statusCode).json(responseData)
    }
)

export const editServiceById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const editedCourse = { ...req.body }
        const { success, statusCode } = await updateModel(
            HospitalService,
            where,
            editedCourse
        )
        const message = success
            ? 'Үйлчлүүлэгч засагдлаа!'
            : 'Үйлчлүүлэгчийг засахад алдаа гарлаа!'
        const responseData = { success, message }
        return res.status(statusCode).json(responseData)
    }
)

export const deleteService = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const { success, statusCode } = await deleteModel(HospitalService, where)
        const message = success
            ? 'Үйлчлүүлэгч устгагдлаа!'
            : 'Үйлчлүүлэгчийг устгахад алдаа гарлаа!'
        const responseData = {
            success,
            statusCode,
            message,
        }
        return res.status(statusCode).json(responseData)
    }
)

// reports
export const getServicesByMonth = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const query = { ...req.query }
        const minDate = query.min
        const maxDate = query.max
        if (!minDate || !maxDate) {
            return res.status(400).json({
                message: 'min date болон max date - ийг явуулна уу',
            })
        }

        const whereCondition: any = {
            createdAt: {
                [Op.and]: [
                    {
                        [Op.gte]: new Date(`${minDate}`),
                    },
                    {
                        [Op.lt]: new Date(`${maxDate}`),
                    },
                ],
            },
            type: req.query.type,
        }

        const patientsByMonth = await HospitalService.findAll({
            attributes: [
                [fn('DATE_FORMAT', col('createdAt'), '%Y-%m'), 'month'], // Format: 'YYYY-MM'
                [fn('COUNT', col('id')), 'patientCount'],
            ],
            where: whereCondition,
            group: [fn('DATE_FORMAT', col('createdAt'), '%Y-%m')], // Group by month
            order: [[fn('DATE_FORMAT', col('createdAt'), '%Y-%m'), 'ASC']], // Order by month
        })

        const patients = patientsByMonth.map((patient) => ({
            month: patient.getDataValue('month'),
            count: patient.getDataValue('patientCount'),
        }))
        return res.status(200).json({
            data: patients,
        })
    }
)

export const getServicesMonthByDay = async (req: Request, res: Response) => {
    const query = { ...req.query }
    const date = query.date as string

    // Validate the provided date
    if (!date || !dayjs(date, 'YYYY-MM', true).isValid()) {
        return res.status(400).json({
            success: false,
            message: 'Please provide a valid date in the format YYYY-MM',
        })
    }

    // Get the first and last day of the specified month
    const startDate = dayjs(date).startOf('month').toDate() // First day of the month
    const startDatePlusOne = dayjs(startDate).add(1, 'day').toDate()
    const endDate = dayjs(date).endOf('month').toDate() // Last day of the month

    const whereCondition: any = {
        createdAt: {
            [Op.gte]: startDatePlusOne,
            [Op.lte]: endDate,
        },
    }
    if (req.query.type) {
        whereCondition['type'] = req.query.type
    }

    try {
    // Fetch patient counts grouped by date
        const servicesCount = await HospitalService.findAll({
            where: whereCondition,
            attributes: [
                [
                    Sequelize.fn('DATE', Sequelize.col('HospitalService.createdAt')),
                    'date',
                ], // Group by date
                // Count male patients
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = true THEN 1 ELSE 0 END'
                        )
                    ),
                    'maleCount',
                ],
                // Count female patients
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = false THEN 1 ELSE 0 END'
                        )
                    ),
                    'femaleCount',
                ],
                // Total count of patients
                [Sequelize.fn('COUNT', Sequelize.col('HospitalService.id')), 'count'],
                // Count of firstTime services
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN HospitalService.type = \'firstTime\' THEN 1 ELSE 0 END'
                        )
                    ),
                    'firstTimeCount',
                ],
                // Count of reTime services
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN HospitalService.type = \'reTime\' THEN 1 ELSE 0 END'
                        )
                    ),
                    'reTimeCount',
                ],
                // Count of services for patients in control
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.isInControl = true THEN 1 ELSE 0 END'
                        )
                    ),
                    'inControlCount',
                ],
                // Count of services by age groups
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal('CASE WHEN patient.age = 1 THEN 1 ELSE 0 END')
                    ),
                    'age_1',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.age BETWEEN 1 AND 4 THEN 1 ELSE 0 END'
                        )
                    ),
                    'age_1_4',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.age BETWEEN 5 AND 9 THEN 1 ELSE 0 END'
                        )
                    ),
                    'age_5_9',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.age BETWEEN 10 AND 14 THEN 1 ELSE 0 END'
                        )
                    ),
                    'age_10_14',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.age BETWEEN 15 AND 19 THEN 1 ELSE 0 END'
                        )
                    ),
                    'age_15_19',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.age BETWEEN 20 AND 24 THEN 1 ELSE 0 END'
                        )
                    ),
                    'age_20_24',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.age BETWEEN 25 AND 29 THEN 1 ELSE 0 END'
                        )
                    ),
                    'age_25_29',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.age BETWEEN 30 AND 34 THEN 1 ELSE 0 END'
                        )
                    ),
                    'age_30_34',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.age BETWEEN 35 AND 39 THEN 1 ELSE 0 END'
                        )
                    ),
                    'age_35_39',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.age BETWEEN 40 AND 44 THEN 1 ELSE 0 END'
                        )
                    ),
                    'age_40_44',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.age BETWEEN 45 AND 49 THEN 1 ELSE 0 END'
                        )
                    ),
                    'age_45_49',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.age BETWEEN 50 AND 54 THEN 1 ELSE 0 END'
                        )
                    ),
                    'age_50_54',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.age BETWEEN 55 AND 59 THEN 1 ELSE 0 END'
                        )
                    ),
                    'age_55_59',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.age BETWEEN 60 AND 64 THEN 1 ELSE 0 END'
                        )
                    ),
                    'age_60_64',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal('CASE WHEN patient.age >= 65 THEN 1 ELSE 0 END')
                    ),
                    'age_65_plus',
                ],

                // Count male patients in each age group
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = true AND patient.age <= 1 THEN 1 ELSE 0 END'
                        )
                    ),
                    'male_age_0_1',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = true AND patient.age BETWEEN 1 AND 4 THEN 1 ELSE 0 END'
                        )
                    ),
                    'male_age_1_4',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = true AND patient.age BETWEEN 5 AND 9 THEN 1 ELSE 0 END'
                        )
                    ),
                    'male_age_5_9',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = true AND patient.age BETWEEN 10 AND 14 THEN 1 ELSE 0 END'
                        )
                    ),
                    'male_age_10_14',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = true AND patient.age BETWEEN 15 AND 19 THEN 1 ELSE 0 END'
                        )
                    ),
                    'male_age_15_19',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = true AND patient.age BETWEEN 20 AND 24 THEN 1 ELSE 0 END'
                        )
                    ),
                    'male_age_20_24',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = true AND patient.age BETWEEN 25 AND 29 THEN 1 ELSE 0 END'
                        )
                    ),
                    'male_age_25_29',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = true AND patient.age BETWEEN 30 AND 34 THEN 1 ELSE 0 END'
                        )
                    ),
                    'male_age_30_34',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = true AND patient.age BETWEEN 35 AND 39 THEN 1 ELSE 0 END'
                        )
                    ),
                    'male_age_35_39',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = true AND patient.age BETWEEN 40 AND 44 THEN 1 ELSE 0 END'
                        )
                    ),
                    'male_age_40_44',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = true AND patient.age BETWEEN 45 AND 49 THEN 1 ELSE 0 END'
                        )
                    ),
                    'male_age_45_49',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = true AND patient.age BETWEEN 50 AND 54 THEN 1 ELSE 0 END'
                        )
                    ),
                    'male_age_50_54',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = true AND patient.age BETWEEN 55 AND 59 THEN 1 ELSE 0 END'
                        )
                    ),
                    'male_age_55_59',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = true AND patient.age BETWEEN 60 AND 64 THEN 1 ELSE 0 END'
                        )
                    ),
                    'male_age_60_64',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = true AND patient.age >= 65 THEN 1 ELSE 0 END'
                        )
                    ),
                    'male_age_65_plus',
                ],

                // Count female patients in each age group
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = false AND patient.age <= 1 THEN 1 ELSE 0 END'
                        )
                    ),
                    'female_age_0_1',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = false AND patient.age BETWEEN 1 AND 4 THEN 1 ELSE 0 END'
                        )
                    ),
                    'female_age_1_4',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = false AND patient.age BETWEEN 5 AND 9 THEN 1 ELSE 0 END'
                        )
                    ),
                    'female_age_5_9',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = false AND patient.age BETWEEN 10 AND 14 THEN 1 ELSE 0 END'
                        )
                    ),
                    'female_age_10_14',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = false AND patient.age BETWEEN 15 AND 19 THEN 1 ELSE 0 END'
                        )
                    ),
                    'female_age_15_19',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = false AND patient.age BETWEEN 20 AND 24 THEN 1 ELSE 0 END'
                        )
                    ),
                    'female_age_20_24',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = false AND patient.age BETWEEN 25 AND 29 THEN 1 ELSE 0 END'
                        )
                    ),
                    'female_age_25_29',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = false AND patient.age BETWEEN 30 AND 34 THEN 1 ELSE 0 END'
                        )
                    ),
                    'female_age_30_34',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = false AND patient.age BETWEEN 35 AND 39 THEN 1 ELSE 0 END'
                        )
                    ),
                    'female_age_35_39',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = false AND patient.age BETWEEN 40 AND 44 THEN 1 ELSE 0 END'
                        )
                    ),
                    'female_age_40_44',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = false AND patient.age BETWEEN 45 AND 49 THEN 1 ELSE 0 END'
                        )
                    ),
                    'female_age_45_49',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = false AND patient.age BETWEEN 50 AND 54 THEN 1 ELSE 0 END'
                        )
                    ),
                    'female_age_50_54',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = false AND patient.age BETWEEN 55 AND 59 THEN 1 ELSE 0 END'
                        )
                    ),
                    'female_age_55_59',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = false AND patient.age BETWEEN 60 AND 64 THEN 1 ELSE 0 END'
                        )
                    ),
                    'female_age_60_64',
                ],
                [
                    Sequelize.fn(
                        'SUM',
                        Sequelize.literal(
                            'CASE WHEN patient.gender = false AND patient.age >= 65 THEN 1 ELSE 0 END'
                        )
                    ),
                    'female_age_65_plus',
                ],
            ],
            include: [
                {
                    model: Patient,
                    attributes: [], // We only need gender from the Patient model
                },
            ],
            group: [Sequelize.fn('DATE', Sequelize.col('HospitalService.createdAt'))], // Group by date
            order: [
                [
                    Sequelize.fn('DATE', Sequelize.col('HospitalService.createdAt')),
                    'ASC',
                ],
            ], // Order by date ascending
        })

        // const result = servicesCount.map((service: any) => {
        //   const {
        //     date,
        //     maleCount,
        //     femaleCount,
        //     count,
        //     firstTimeCount,
        //     reTimeCount,
        //     inControlCount,
        //     age_1,
        //     age_1_4,
        //     age_5_9,
        //     age_10_14,
        //     age_15_19,
        //     age_20_24,
        //     age_25_29,
        //     age_30_34,
        //     age_35_39,
        //     age_40_44,
        //     age_45_49,
        //     age_50_54,
        //     age_55_59,
        //     age_60_64,
        //     age_65_plus,
        //     male_age_0_1,
        //     male_age_1_4,
        //     male_age_5_9,
        //     male_age_10_14,
        //     male_age_15_19,
        //     male_age_20_24,
        //     male_age_25_29,
        //     male_age_30_34,
        //     male_age_35_39,
        //     male_age_40_44,
        //     male_age_45_49,
        //     male_age_50_54,
        //     male_age_55_59,
        //     male_age_60_64,
        //     male_age_65_plus,
        //     female_age_0_1,
        //     female_age_1_4,
        //     female_age_5_9,
        //     female_age_10_14,
        //     female_age_15_19,
        //     female_age_20_24,
        //     female_age_25_29,
        //     female_age_30_34,
        //     female_age_35_39,
        //     female_age_40_44,
        //     female_age_45_49,
        //     female_age_50_54,
        //     female_age_55_59,
        //     female_age_60_64,
        //     female_age_65_plus,
        //   } = service;
        //   return {
        //     date,
        //     maleCount,
        //     femaleCount,
        //     count,
        //     firstTimeCount,
        //     reTimeCount,
        //     inControlCount,
        //     totalAges: {
        //       age_1,
        //       age_1_4,
        //       age_5_9,
        //       age_10_14,
        //       age_15_19,
        //       age_20_24,
        //       age_25_29,
        //       age_30_34,
        //       age_35_39,
        //       age_40_44,
        //       age_45_49,
        //       age_50_54,
        //       age_55_59,
        //       age_60_64,
        //       age_65_plus,
        //     },
        //     totalAgesGender: {
        //       male: {
        //         male_age_0_1,
        //         male_age_1_4,
        //         male_age_5_9,
        //         male_age_10_14,
        //         male_age_15_19,
        //         male_age_20_24,
        //         male_age_25_29,
        //         male_age_30_34,
        //         male_age_35_39,
        //         male_age_40_44,
        //         male_age_45_49,
        //         male_age_50_54,
        //         male_age_55_59,
        //         male_age_60_64,
        //         male_age_65_plus,
        //       },
        //       female: {
        //         female_age_0_1,
        //         female_age_1_4,
        //         female_age_5_9,
        //         female_age_10_14,
        //         female_age_15_19,
        //         female_age_20_24,
        //         female_age_25_29,
        //         female_age_30_34,
        //         female_age_35_39,
        //         female_age_40_44,
        //         female_age_45_49,
        //         female_age_50_54,
        //         female_age_55_59,
        //         female_age_60_64,
        //         female_age_65_plus,
        //       },
        //     },
        //   };
        // });
        res.json({
            success: true,
            data: servicesCount,
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching patient data',
            error: error.message,
        })
    }
}

export const getServicesByMonthCategorizedByAge = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const query = { ...req.query }
        const minDate = query.min
        const maxDate = query.max

        if (!minDate || !maxDate) {
            return res.status(400).json({
                message: 'Please provide min and max dates.',
            })
        }

        const whereCondition: any = {
            createdAt: {
                [Op.and]: [
                    {
                        [Op.gte]: new Date(`${minDate}`),
                    },
                    {
                        [Op.lt]: new Date(`${maxDate}`),
                    },
                ],
            },
        }
        if (req.query.type) {
            whereCondition.type = req.query.type
        }
        // Create a query to categorize patients by month and age group
        const patientsByMonth = await HospitalService.findAll({
            attributes: [
                // Group by formatted month
                [fn('DATE_FORMAT', col('HospitalService.createdAt'), '%Y-%m'), 'month'],
                // Group by age categories
                [
                    literal(`
            CASE
             WHEN Patient.age >= 0 AND Patient.age < 10 THEN '0-9'
              WHEN Patient.age >= 10 AND Patient.age < 20 THEN '10-19'
              WHEN Patient.age >= 20 AND Patient.age < 30 THEN '20-29'
              WHEN Patient.age >= 30 AND Patient.age < 40 THEN '30-39'
              WHEN Patient.age >= 40 AND Patient.age < 50 THEN '40-49'
              WHEN Patient.age >= 50 AND Patient.age < 60 THEN '50-59'
              WHEN Patient.age >= 60 AND Patient.age < 70 THEN '60-69'
              WHEN Patient.age >= 70 AND Patient.age < 80 THEN '70-79'
              WHEN Patient.age >= 80 AND Patient.age < 90 THEN '80-89'
              WHEN Patient.age >= 90 THEN '90+'
              ELSE 'UNKNOWN'
            END
          `),
                    'ageGroup',
                ],
                [fn('COUNT', col('HospitalService.id')), 'patientCount'],
            ],
            where: whereCondition,
            include: [
                {
                    model: Patient,
                    attributes: ['age'],
                },
            ],
            group: [
                fn('DATE_FORMAT', col('HospitalService.createdAt'), '%Y-%m'),
                'ageGroup',
            ], // Group by month and age group
            order: [
                [fn('DATE_FORMAT', col('HospitalService.createdAt'), '%Y-%m'), 'ASC'],
            ], // Order by month
        })

        const patients = patientsByMonth.map((patient) => ({
            month: patient.getDataValue('month'),
            ageGroup: patient.getDataValue('ageGroup'),
            count: patient.getDataValue('patientCount'),
        }))

        return res.status(200).json({
            data: patients,
        })
    }
)
