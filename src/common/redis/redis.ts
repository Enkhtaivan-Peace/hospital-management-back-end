// import { client, refreshConnection } from "../../main";
import { createClient } from 'redis'
export const client = createClient()
client.on('error', (err) => console.log('Redis Client Error', err))
client.connect()

interface ISetCache {
  cacheKey: string;
  data: any;
  time?: number;
}

export const RedisCache = {
    getCachedData: async (cacheKey: string) => {
        if (client.isReady) {
            const data = await client.get(cacheKey)
            return data ? JSON.parse(data) : null
        }
        return null
    },
    setCacheData: async ({ cacheKey, data, time = 3600 }: ISetCache) => {
        client.isReady && (await client.set(cacheKey, JSON.stringify(data)))
    },
}

export const CACHE_KEYS = {
    TODOS: 'todos',
}
