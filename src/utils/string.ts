import slugify from 'slugify'

export function slugger(str: string): string {
    return slugify(str, { lower: true })
}