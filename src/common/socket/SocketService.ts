import { Server as HTTPServer } from 'http'
import { Server as SocketServer, Socket } from 'socket.io'
import { disconnectReasons } from './disconnectReasons'
import { userSockets } from '../../features/user/user.socket'

export class SocketService {
    private socketServer: SocketServer

    constructor(expressService: HTTPServer) {
        this.socketServer = new SocketServer(expressService, {
            cors: {
                origin: 'http://localhost:3000',
                methods: ['GET', 'POST'],
                allowedHeaders:
          'Authorization, Set-Cookie, Content-Type, Access-Control-Allow-Origin',
                credentials: true,
            },
        })
        this.socketServer.on('connection', this.onConnection)
    }

    public onConnection(socket: Socket) {
        console.log('Socket сервис Client талтай холбогдлоо!!!')
        userSockets(this.socketServer, socket)

        socket.on('disconnect', (reason: any) => {
            const disconnectReason = disconnectReasons(reason)
            console.log('disconnectReason:', disconnectReason)
        })
    }
}
