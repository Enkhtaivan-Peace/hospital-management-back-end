import asyncHandler from 'express-async-handler'
import { Request, Response } from 'express'
import { Patient } from '../patient/patient.model'
import { Diagnose } from '../diagnose/diagnose.model'
import { DiagnoseEurope } from '../diagnoseEurope/diagnoseEurope.model'
import { Admin } from '../admin/admin.model'
import { Op, Sequelize } from 'sequelize'

export const getStats = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const totalAdmin = await Admin.count()
        const totalPatient = await Patient.count()
        const totalDiagnose = await Diagnose.count()
        const totalDiagnoseEurope = await DiagnoseEurope.count()

        return res.status(200).json({
            success: true,
            data: {
                totalAdmin,
                totalPatient,
                totalDiagnose,
                totalDiagnoseEurope,
            },
        })
    }
)

export const getPatientPerMonth = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { year, month } = req.query
        console.log(req.query)
        if (!year || !month) {
            return res.status(400).json({
                success: false,
                message: 'сар, жил дамжуулна уу',
            })
        }

        const startDate = new Date(`${year}-${month}-01T00:00:00Z`)
        const endDate = new Date(startDate)

        endDate.setMonth(endDate.getMonth() + 1)

        const count = await Patient.count({
            where: {
                createdAt: {
                    [Op.gte]: startDate,
                    [Op.lt]: endDate,
                },
            },
        })

        res.status(200).json({
            success: true,
            data: {
                month: `${year}-${month}`,
                count,
            },
        })
    }
)

export const getPatientsLastWeek = async (req: Request, res: Response) => {
    // Get today's date
    const endDate = new Date() // Today's date
    const startDate = new Date() // Initialize startDate
    startDate.setDate(endDate.getDate() - 30) // Set start date to 7 days ago

    // Fetch patient counts grouped by date
    const patientsCount = await Patient.findAll({
        where: {
            createdAt: {
                [Op.gte]: startDate, // Start date (7 days ago)
                [Op.lte]: endDate, // End date (today)
            },
        },
        attributes: [
            [Sequelize.fn('DATE', Sequelize.col('createdAt')), 'date'], // Group by date
            [Sequelize.fn('COUNT', Sequelize.col('id')), 'count'],
        ],
        group: ['date'],
        order: [['date', 'ASC']], // Order by date ascending
    })

    res.json({
        success: true,
        data: patientsCount,
    })
}
