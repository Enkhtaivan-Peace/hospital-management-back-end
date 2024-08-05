import bcrypt from 'bcrypt'

export async function hashPassword(password:string):Promise<string> {
    const saltRounds = 10
    const salt = await bcrypt.genSalt(saltRounds)
    const hash = await bcrypt.hash(password, salt)
    return hash
}

export async function comparePassword(clientPassword:string, serverPassword:string): Promise<Boolean> {
    const isValid = await bcrypt.compare(clientPassword , serverPassword)
    return isValid
}