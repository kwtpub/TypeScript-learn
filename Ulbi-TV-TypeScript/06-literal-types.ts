// Literal Types и Const Assertions
// Ограничение значений конкретными литералами

type ComponentProps = {
    className: string;
    color: 'red' | 'green';
};

type Color = 'red' | 'green' | 'blue';
type Size = 4 | 6 | 16;
type Bool = false | true;

const color: Color = 'green';

const values = {
    color: 'green',
} as const; // Делает все свойства readonly и типы литеральными

function paint(color: Color) {
    // ...
}

paint(values.color); // OK: 'green' is literal type

