import cors from 'cors'
import { Express } from 'express'
const whiteList: Array<string> = [
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:8000',
    'https://odi-system.com',
]

const corsOptions = {
    origin: function (origin: any, callback: Function) {
        if (!origin) {
            //for bypassing postman req with  no origin
            return callback(null, true)
        }
        if (whiteList.indexOf(origin) !== -1) {
            callback(null, true)
        } else {
            callback(new Error('cors - оор хандахыг хориглосон'))
        }
    },
    credentials: true,
}

export default function globalCors(app: Express) {
    app.use(cors(corsOptions))
    app.options('http://localhost:3000', cors())
    app.options('https://odi-system.com', cors())
}
