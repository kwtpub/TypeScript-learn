interface User {
  name: string;
  age: number;
  friends?: Array<string>;
}

interface User2 {
  name?: string;
  age?: number;
  friends?: Array<string>;
}

type ReadonlyType = {

}
