type Literal = 'red' | 'green';
type Id = number[];

// Два интерфейса можно, а типа нет
interface Base {
  username: string;
  age: number;
}

interface Base {
  password: string;
}

const user: Base = {
  age: 1,
  password: 'hello',
  username: 'ala'
}

interface User extends Base {
  password: string;
}

type UserType = Base & {
  password: string;
}

type Touple = [number, string, 5]
type SetState<T> = [T, (newValue: T) => void]

// const appState: SetState<string> = ['hello', setStateApp('0')]

const topple: Touple = [6, '1', 5]

// Производительность работы с интерфейсом 
interface User3 {
  username: string;
}
interface User4 {
  password: string;
}

interface Foo2 extends User3, User4  {
    
}
// Работает быстрее и эффективнее чем intersection (Пересечение) types 
type User5 =  { username: string; };
type User6 = { password: string; };
type Person = User5 & User6;


type Fn = (arg: number) => string;

interface Fn2 {
  (arg:number): string;
}

const fn: Fn = () => {
  return '123'
}

const fn2: Fn2 = () => {
  return '123'
}


