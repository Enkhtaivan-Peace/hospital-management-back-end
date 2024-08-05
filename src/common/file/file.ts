import { Express } from 'express'
import path from 'path'

export default function file(app: Express, express :any) {
    app.use(express.static(path.join(__dirname + '/public')))
}