import jwt from 'jsonwebtoken'

class JwtUtils {
    static readonly SECRET_KEY = process.env.ACCESS_TOKEN_SECRET!
    static readonly REFRESH_TOKEN_SECRET_KEY = process.env.REFRESH_TOKEN_SECRET!

    static createToken(payload: Record<string, unknown>): string {
        try {
            const token = jwt.sign(payload, this.SECRET_KEY, { expiresIn: '1d' })
            return token
        } catch (e: any) {
            console.log(e)
            throw new Error(e)
        }
    }

    static verifyToken(token: string): Promise<Record<string, unknown>> {
        return new Promise((resolve, reject) => {
            jwt.verify(token, this.SECRET_KEY, (err, decoded) => {
                if (err) {
                    reject(err)
                } else {
                    resolve(decoded as Record<string, unknown>)
                }
            })
        })
    }

    static createRefreshToken(payload: Record<string, unknown>): string {
        try {
            const refreshToken = jwt.sign(payload, this.REFRESH_TOKEN_SECRET_KEY, {
                expiresIn: '1h',
            })
            return refreshToken
        } catch (e: any) {
            throw new Error(e)
        }
    }

    static verifyRefresh(token: string): Promise<Record<string, unknown>> {
        return new Promise((resolve, reject) => {
            jwt.verify(token, this.REFRESH_TOKEN_SECRET_KEY, (err, decoded) => {
                if (err) {
                    reject(err)
                } else {
                    resolve(decoded as Record<string, unknown>)
                }
            })
        })
    }
}
export default JwtUtils
