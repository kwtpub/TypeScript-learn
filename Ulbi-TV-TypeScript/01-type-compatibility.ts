// Совместимость типов (Type Compatibility)
// Демонстрирует принцип структурной типизации в TypeScript

type SuperType = {
    name: string;
};

type SubType = {
    name: string;
    age: number;
};

const subType: SubType = { name: 'Aa', age: 25 };
const superType: SuperType = subType; // OK: SubType содержит все поля SuperType

console.log(subType);
console.log(superType);

const superType2: SuperType = { name: 'Ada' };
// const subType2: SubType = superType2; // ERROR: SuperType не содержит поле age

console.log(superType2);

