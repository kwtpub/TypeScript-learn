const obj = {
  name: 'ulby',
  age: 25
}

type Person = typeof obj;

let color = 'red';
// Если хочешь зафиксировать старайся оставлять const а ге let 
type RedColor = typeof color;

const green: RedColor = 'reen';

function getData(user: Person): number {
  return 5;
}

type GetDataFn = typeof getData;

type getDataReturnValue = ReturnType<typeof getData>
type getDataParams = Parameters<typeof getData>

type PrsonKey = keyof typeof obj;

function getByKey<T, K extends keyof T>(obj: T, key: K) {
  return obj[key]
}

getByKey(obj,"name")
