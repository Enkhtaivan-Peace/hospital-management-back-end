import Joi  from 'joi'

export const userSchema = Joi.object({
    username: Joi.string().max(10).required(),
    email: Joi.string().email().required()
})