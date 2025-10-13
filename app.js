"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getFullName(user) {
    return `${user.firn}, ${user.surn}`;
}
const getFullNameArrow = (first, surnmae) => {
    return '';
};
console.log(getFullName('a', 'a'));
const user = {
    firn: 'ant',
    surn: 'Lar',
    city: 'Mosc',
    age: 30
};
console.log(getFullName(user));
//# sourceMappingURL=app.js.map