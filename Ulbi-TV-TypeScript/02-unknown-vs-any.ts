// Unknown vs Any
// unknown - безопасная альтернатива any, требует проверки типа перед использованием

const value: number = 4;
let value1: any;

function logData(data: unknown) {
    let value: string;
    
    if (typeof data === 'string') {
        value = data; // OK: тип проверен
    }
    
    if (Array.isArray(data)) {
        data; // теперь TypeScript знает что это массив
    }
}

