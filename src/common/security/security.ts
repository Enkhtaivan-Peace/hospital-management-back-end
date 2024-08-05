import { Express } from 'express'
import helmet from 'helmet'
import hpp from 'hpp'
export default function securities(app:Express) {
    app.use(helmet())
    app.use(hpp())
}