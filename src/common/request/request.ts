import { Express } from 'express'
import bodyParser from 'body-parser'

export default function request(app:Express) {
    app.use(bodyParser.json())
}