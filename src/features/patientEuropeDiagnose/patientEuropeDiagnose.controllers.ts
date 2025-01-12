import { Request, Response } from 'express'
import { prepareRequest } from '../../common/request/request.utils'
import { deleteModel, getModels } from '../../utils/crud'
import { PatientEuropeDiagnose } from './patientEuropeDiagnose.models'
import asyncHandler from 'express-async-handler'
import { Patient } from '../patient/patient.model'
import { Op } from 'sequelize'
import { DiagnoseEurope } from '../diagnoseEurope/diagnoseEurope.model'
import { Diagnose } from '../diagnose/diagnose.model'

export const addEuropeDiagnosePatient = asyncHandler(
    async (req: Request, res: Response) => {
        const { patientId, diagnoseEuropeId } = req.body
        const patient = await Patient.findByPk(patientId)
        const diagnoseEurope = await DiagnoseEurope.findByPk(diagnoseEuropeId)

        if (patient && diagnoseEurope) {
            await patient.$add('europeDiagnoses', diagnoseEurope)
            res.status(200).json({ message: 'Diagnose added to patient' })
        } else {
            res.status(404).json({ error: 'Patient or Diagnose not found' })
        }
    }
)
export const deleteEuropeDiagnosePatient = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { patientId, diagnoseEuropeId } = req.body

        const where = { where: { patientId, diagnoseEuropeId } }
        const { success, statusCode } = await deleteModel(
            PatientEuropeDiagnose,
            where
        )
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

export const getPatientEuropeDiagnoses = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const queryOBJ = { ...req.query }
        const { query, paginate } = await prepareRequest(
            queryOBJ,
            PatientEuropeDiagnose
        )
        const { data, success, statusCode, message } = await getModels(
            PatientEuropeDiagnose,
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

export const getPatientEuropeDiagnosesList = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { patientId } = req.query

        if (!patientId) {
            res.status(400).json({ message: 'patientId дамжуулна уу' })
        }
        const patient = await Patient.findByPk(+patientId!, {
            include: [DiagnoseEurope, Diagnose],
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

export const getEuropeDiagnosePatientsList = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { diagnoseId } = req.query

        if (!diagnoseId) {
            res.status(400).json({ message: 'patientId дамжуулна уу' })
        }

        const diagnose = await DiagnoseEurope.findByPk(+diagnoseId!)
        if (!diagnose) res.status(404).json({ message: 'Онош олдсонгүй!' })

        const patientWhere: any = {}

        const { name, registerNumber, isInControl, gender, isUb } = req.query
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
                model: DiagnoseEurope,
                where: { id: diagnoseId },
            },
        ]
        const { query, paginate } = await prepareRequest(queryOBJ, Patient, {
            includeObj,
        })

        const patients = await Patient.findAll({
            include: [
                {
                    model: DiagnoseEurope,
                    where: { id: diagnoseId },
                    through: { attributes: [] },
                },
                {
                    model: Diagnose,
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
