// Type Narrowing с оператором 'in'
// Сужение типов через проверку наличия свойства

interface User {
    username: string;
    age: number;
}

interface Person {
    lastname: string;
    firstname: string;
    age: number;
}

function fn3(arg: User | Person) {
    if ('username' in arg) {
        arg; // arg is User
    }
    if ('firstname' in arg) {
        arg; // arg is Person
    }
}

