import { Request, Response } from 'express'
import { prepareRequest } from '../../common/request/request.utils'
import { deleteModel, getModels } from '../../utils/crud'
import { PatientDiagnose } from './patientDiagnose.models'
import asyncHandler from 'express-async-handler'
import { Patient } from '../patient/patient.model'
import { Diagnose } from '../diagnose/diagnose.model'
import { Op } from 'sequelize'
import { DiagnoseEurope } from '../diagnoseEurope/diagnoseEurope.model'

export const addDiagnosePatient = asyncHandler(
    async (req: Request, res: Response) => {
    // try {
        const { patientId, diagnoseId } = req.body
        const patient = await Patient.findByPk(patientId)
        const diagnose = await Diagnose.findByPk(diagnoseId)

        if (patient && diagnose) {
            await patient.$add('diagnoses', diagnose)
            res.status(200).json({ message: 'Diagnose added to patient' })
        } else {
            res.status(404).json({ error: 'Patient or Diagnose not found' })
        }
    // } catch (error) {
    //   console.log(error);
    //   res.status(500).json({ error: "Error adding diagnose to patient" });
    // }
    }
)

export const deleteDiagnosePatient = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { patientId, diagnoseId } = req.body

        const where = { where: { patientId, diagnoseId } }
        const { success, statusCode } = await deleteModel(PatientDiagnose, where)
        const message = success
            ? 'Тухайн үйлчлүүлэгчид хамаарах тухайн онош устгагдлаа'
            : 'Тухайн үйлчлүүлэгчид хамаарах тухайн онош устгахад алдаа гарлаа!'
        const responseData = {
            success,
            statusCode,
            message,
        }
        return res.status(statusCode).json(responseData)
    }
)

export const getPatientDiagnoses = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const queryOBJ = { ...req.query }
        const { query, paginate } = await prepareRequest(queryOBJ, PatientDiagnose)
        const { data, success, statusCode, message } = await getModels(
            PatientDiagnose,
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

export const getPatientDiagnosesList = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { patientId } = req.query

        if (!patientId) {
            res.status(400).json({ message: 'patientId дамжуулна уу' })
        }
        const patient = await Patient.findByPk(+patientId!, {
            include: [Diagnose, DiagnoseEurope],
        })

        if (patient) {
            const {
                name,
                registerNumber,
                address,
                isUb,
                gender,
                desc,
                isInControl,
                createdAt,
                updatedAt,
                deletionDate,
            } = patient
            res.status(200).json({
                data: {
                    patient: {
                        id: patient.id,
                        name,
                        registerNumber,
                        address,
                        isUb,
                        gender,
                        desc,
                        isInControl,
                        createdAt,
                        updatedAt,
                        deletionDate,
                    },
                    diagnoses: {
                        mainDiagnoses: patient.diagnoses,
                        europeDiagnoses: patient.europeDiagnoses,
                    },
                },
            })
        } else {
            res.status(404).json({ error: 'Patient not found' })
        }
    }
)

export const getDiagnosePatientsList = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { diagnoseId } = req.query

        if (!diagnoseId) {
            res.status(400).json({ message: 'diagnoseId дамжуулна уу' })
        }

        const diagnose = await Diagnose.findByPk(+diagnoseId!)
        if (!diagnose) res.status(404).json({ message: 'Онош олдсонгүй!' })

        const patientWhere: any = {}

        const {
            name,
            registerNumber,
            isInControl,
            gender,
            isUb,
            search,
            searchField,
        } = req.query

        if (search && searchField) {
            patientWhere[`${searchField}`] = {
                [Op.like]: `%${search}%`,
            }
        }

        if (name) {
            patientWhere.name = { [Op.like]: `%${name}%` }
        } else if (registerNumber) {
            patientWhere.registerNumber = { [Op.like]: `%${registerNumber}%` }
        }

        if (isInControl === 'true' || isInControl === 'false') {
            const isControl = isInControl === 'true' ? 1 : 0
            patientWhere.isInControl = { [Op.like]: `%${isControl}%` }
        } else if (gender === 'true' || gender === 'false') {
            const isMale = gender === 'true' ? 1 : 0
            patientWhere.gender = { [Op.like]: `%${isMale}%` }
        } else if (isUb) {
            const isHot = isUb === 'true' ? 1 : +0
            patientWhere.isUb = { [Op.like]: `%${isHot}%` }
        }

        const queryOBJ = { ...req.query }
        const includeObj = [
            {
                model: Diagnose,
                where: { id: diagnoseId },
            },
        ]
        const { query, paginate } = await prepareRequest(queryOBJ, Patient, {
            includeObj,
        })

        const patients = await Patient.findAll({
            include: [
                {
                    model: Diagnose,
                    where: { id: diagnoseId },
                    through: { attributes: [] },
                },
                {
                    model: DiagnoseEurope,
                    required: false,
                },
            ],
            where: patientWhere,
            limit: query.limit,
            offset: query.offset,
        })

        res.status(200).json({
            message: 'Тухайн оношд хамаарах үйлчлүүлэгч нар',
            data: {
                diagnose,
                patients: {
                    data: patients,
                    paginate,
                },
            },
        })
    }
)
