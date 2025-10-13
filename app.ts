function getFullName(user: {firn: string, surn: string}) : string  {

  return `${user.firn}, ${user.surn}`
}


const getFullNameArrow = (first: string, surnmae: string) : string => {
  return '';
}


const user = {
  firn: 'ant',
  surn: 'Lar',
  city: 'Mosc',
  age: 30,
  skills: {
    dev: true,
    devops: true
  }
};

console.log(getFullName(user))
