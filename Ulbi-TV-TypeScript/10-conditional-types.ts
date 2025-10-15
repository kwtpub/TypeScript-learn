// Conditional Types
// Типы которые зависят от условий

type IsArray<T> = T extends any[] ? true : false;

const first: IsArray<string[]> = true;
const second: IsArray<string> = false;

interface User {
    username: string;
}

type RandomName<T> = T extends User ? { value: number } : { value: string };

const third: RandomName<{ username: string; age: number }> = { value: 123 };

