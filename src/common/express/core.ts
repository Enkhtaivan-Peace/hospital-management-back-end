import connection from '../config/connection'
import { Server as HttpServer } from 'http'
import colors from 'colors'
import { runSeeds } from '../../utils/seed'
colors.enable()

export const start = async (
    server: HttpServer,
    port: number | string
): Promise<void> => {
    try {
        await connection.sync({
            alter: true,
        })
        await runSeeds()
        server.listen(port, () => {
            console.log(`Server started on port ${port}`.underline.green)
        })
    } catch (error) {
        console.error(error)
        process.exit(1)
    }
}
