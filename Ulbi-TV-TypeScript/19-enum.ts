type ValueOf<T> = T[keyof T];

const Color = {
  RED: 'red',
  GREEN: 'green',
  BLUE: 'blue'
} as const;
// CONST OBJECT
type Color2 = ValueOf<typeof Color>

enum Color3  {
  RED,
  GREEN,
  BLUE = 5,
  YELLOW,
}

console.log(Color3[0])



function setColor(color: Color2) {

}


// Пример 4 
type User1 = {
  username: string;
  age: number;
}

type User2 = {
  username: string;
  age: number;
}

function prepareUser(user: {username: string; age: number;}) {

}

const user1: User1 = {
  age: 25,
  username: 'kwtpub' 
}
const user2: User2 = {
  age: 40,
  username: 'Petr'
}

prepareUser(user1)
prepareUser(user2)

// При ENUM все что выше работать не будет 
enum Enum1 {
  RED = 'red',
}
enum Enum2 {
  RED = 'red'
}

// function prepareUser(user: Enum1) {
//
// }

