import cookieparser from 'cookie-parser'
import { Express } from 'express'
export default function cookie(app:Express) {
    app.use(cookieparser())
}