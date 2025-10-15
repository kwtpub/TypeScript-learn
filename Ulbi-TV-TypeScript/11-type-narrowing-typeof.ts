// Type Narrowing с typeof
// Сужение типов через проверку typeof

function fn(arg: number | string | null) {
    if (typeof arg === 'number') {
        return arg; // arg is number
    } else if (typeof arg === 'string') {
        return arg; // arg is string
    }

    return arg; // arg is null
}

function fn2(arg: number | string | null) {
    if (arg === null) {
        arg; // arg is null
    }
    if (arg === '123') {
        arg; // arg is '123'
    }
    return arg;
}

