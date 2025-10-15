// Type Narrowing с instanceof
// Сужение типов через проверку экземпляра класса

class Bmw {
    bmwDrive() {
        console.log('BMW driving');
    }
}

class Audi {
    audiDrive() {
        console.log('Audi driving');
    }
}

const bmw = new Bmw();
const audi = new Audi();

function fn4(arg: Bmw | Audi) {
    if (arg instanceof Bmw) {
        arg.bmwDrive(); // arg is Bmw
    } else {
        arg.audiDrive(); // arg is Audi
    }

    arg;
}

