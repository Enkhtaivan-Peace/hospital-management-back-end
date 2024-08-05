export function disconnectReasons(reason:any) {
    let reasonMessage
    if (reason === 'server shutting down') reasonMessage = 'сэрвэр унтарсан'
    if (reason === 'transport close') reasonMessage = 'client талаас холболт саллаа'
    if (reason === 'transport error') reasonMessage = 'The connection has encountered an error'
    if (reason === 'ping timeout') reasonMessage = 'The client did not send a PONG packet in the pingTimeout delay'
    if (reason === 'server namespace disconnect') reasonMessage = 'The socket was forcefully disconnected with socket.disconnect'
    if (reason === 'client namespace disconnect') reasonMessage = 'The client has manually disconnected the socket using socket.disconnect()'
    return reasonMessage
}