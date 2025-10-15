// Generic Functions и Classes
// Параметризация функций и классов

interface User {
    id: string;
    createAt: string;
}

function createEntity<T extends { id: string; createAt: string }>(arg: T) {
    return arg;
}

// createEntity<User>({}); // ERROR: missing required fields

class Order<T> {
    private data: T;

    constructor(arg: T) {
        this.data = arg;
    }
}

