import rateLimit from 'express-rate-limit'

export const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 300, // limit each IP to 300 requests per windowMs
    message: 'Too many requests, please try again later.', // Custom message to return
    headers: true, // Include the rate limit info in the `RateLimit-*` headers
})
