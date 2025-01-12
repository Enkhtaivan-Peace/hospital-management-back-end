import { Router, Express, Request } from 'express'

export function homeRoutes(app: Express) {
    app.get('/', (req, res) => {
        res.send(`<html>
                <body>
                    <h1> энэ бол оточ одь </h1>
                </body>
            </html>`)
    })
}
