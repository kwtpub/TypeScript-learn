// dinamic conversion
let a = 10;
let b = a + '123';

interface Person {
  age: number;
  username: string;
  password: string;
}

const obj = {
  age: 25,
  username: 'KWTPUB',
  asdasd: 1,
  password: 'a'
} as Person // Опасно

const obj2 = <Person>{
  age: 25,
  username: 'KWTPUB',
  asdasd: 1,
  password: 'a'
} 
// const str = '12345' as unknown as number;
// console.log(typeof str)
// console.log(str.toFixed(2))

// 4.9 typescript
const obj3 = {
  age: 25,
  username: 'KWTPUB',
  password: 'a'
} satisfies Person;

// function JSONParse<T>(data: string) : T {
//   return JSON.parse(data) as T;
// }
//
// const parsedJson: Person = JSON.parse('{age: 25}')
// async function fn() {
//   const data = await fetch('');
//   const parseData = await data.json()
// }
const PersonKeys = {
  age: 'age',
  username: 'username',
  password: 'password',
} as const;
// age | username | password
const key = Object.keys(obj)

function keys<T extends object>(data: T): Array<keyof T> {
  return Object.keys(data) as Array<keyof T>
}

const k = keys(obj)

// WARNING
// function keys<T extends object>

type EmptyObject = {};

const obj1: EmptyObject = { age: '123' }; // принимает что угодно 
const obj2: EmptyObject = 1;
const obj3: EmptyObject = "";
const obj4: EmptyObject = () => {};
const obj5: EmptyObject = null;
const obj6: EmptyObject = undefined;

const obj7: Object = {};
const obj8: Object = 1;
const obj9: Object = "";
const obj10: Object = () => {};
const obj11: Object = null;
const obj12: Object = undefined;

const obj13: object = {};
const obj14: object = 1;
const obj15: object = "";
const obj16: object = () => {};
const obj17: object = null;
const obj18: object = undefined;


// Правильно использовать object с маленькой буквы
