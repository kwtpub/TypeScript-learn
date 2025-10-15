// Discriminated Unions
// Объединение типов с общим дискриминирующим полем

interface BaseCar {
    maxSpeed: number;
    weight: number;
}

interface Bmw extends BaseCar {
    type: 'bmw';
    bmwField: string;
}

interface Audi extends BaseCar {
    type: 'audi';
    audiField: string;
}

interface Toyota extends BaseCar {
    type: 'toyota';
    toyotaField: string;
}

type Car = Audi | Bmw | Toyota;

function fn5(arg: Car) {
    switch (arg.type) {
        case 'audi':
            arg.audiField;
            break;
        case 'bmw':
            arg.bmwField;
            break;
        case 'toyota':
            arg.toyotaField;
            break;
    }
}

