import { Server, Socket } from 'socket.io'
import { withTimeOut } from '../../utils/timer'
import { userSchema } from './user.schema'
// import { User } from './user.model'

export const userSockets = (io_server: Server, socket: Socket) => {
    const createUser = (payload: any, callback: Function) => {
        if (typeof callback !== 'function') {
            return socket.disconnect()
        }

        const userPayload = {
            username: payload.username,
            email: payload.email,
        }
        const { error, value } = userSchema.validate(userPayload)
        console.log('error & value: ', error, value)
        if (error) {
            callback({ status: 'client талаас өгөгдөл нэмэхэд алдаа гарлаа', error })
        }
        try {
            //   User.create(payload);
            callback({ status: 'Client талаас өгөгдөл амжилттай нэмлээ', payload })
        } catch (error) {
            callback({ status: 'client талаас өгөгдөл нэмэхэд алдаа гарлаа', error })
        }
    }
    const readUser = (userId: any, callback: Function) => {
        console.log(userId)
    }

    socket.on('user:create', createUser)
    socket.on('user:read', readUser)
    socket.on('hey', (arg: any) => {
        console.log('front талаас илгээсэн мэдээлэл:', arg)
    })
    socket.on(
        'callback turshilt',
        (arg1: any, arg2: any, callback: (arg0: { status: string }) => void) => {
            console.log(arg1, arg2)
            callback({
                status:
          'front тал руу callback -аар явуулсан мэдээлэл. front тал дээр response обьектоор орж ирнэ',
            })
        }
    )

    socket.emit('hello', 'backend socket service талаас илгээсэн мэдээлэл')
    socket.emit('hello', { name: 'John' }) // json өгөгдөл дамжуулж болдог юм бна JSON.stringify({name:"John"}) функц ашиглах нь BAD PRACTICE

    socket.emit(
        'timeout',
        1,
        2,
        withTimeOut(
            () => {
                console.log('success!')
            },
            () => {
                console.log('цаг дууслаа!')
            },
            3000
        )
    )

    socket.on('ping', (count: any) => {
        console.log('ping:', count)
    })

    socket.once('one time', (...args: any) => {
        console.log('once', ...args)
    })

    const listener = (...args: any[]) => {
        console.log(args)
    }
    socket.on('details', listener)

    socket.off('details', listener) // сокет устгах
    socket.removeAllListeners('details')
    // socket.removeAllListeners()

    socket.onAny((addedNewListener: any, ...args: any) => {
        console.log(`onAny:${addedNewListener}`, args)
    })
}
