export function withTimeOut<T>(
    onSuccess: (this: T, ...args: any[]) => void,
    onTimeout: () => void,
    timeout: number
) {
    let called = false
    const timer = setTimeout(() => {
        if (called) return
        called = true
        onTimeout()
    }, timeout)

    return function (this: T, ...args: any[]) {
        if (called) return
        called = true
        clearTimeout(timer)
        onSuccess.apply(this, args)
    }
}