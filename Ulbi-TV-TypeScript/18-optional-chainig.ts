interface Person {
  name: string;
  address?: {
    street: string;
  };
  getAge?: () => number;
  array?: string[] 
}

const person: Person = {
  name: 'Ulby tv',
}

person.address?.street

function prepareUser(user: Person ) {
  console.log(user.address!.street)
  // console.log(user.address?.street)
  // console.log(user.getAge?.())
  // console.log(user.array?.[0])
}

prepareUser({name: '123'})

// webpackConfig(Config: Config) {
//   C
// }


