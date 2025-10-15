// Type Predicates
// Создание собственных функций для проверки типов

interface BaseCar {
    maxSpeed: number;
    weight: number;
}

interface Bmw extends BaseCar {
    type: 'bmw';
}

type Car = Bmw;

function isCar(value: any): value is Car {
    return 'maxSpeed' in value;
}

function fn6(value: unknown) {
    if (isCar(value)) {
        value; // value is Car
        value.maxSpeed;
    }
}

