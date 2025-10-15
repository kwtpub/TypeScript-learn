// Intersection Types и Void
// Intersection создает тип с пересечением свойств

type RandomName = string & number; // never - невозможный тип

function fn(): void {
    console.log();
}

type FnType = (arg1: number, arg2: number) => void;

