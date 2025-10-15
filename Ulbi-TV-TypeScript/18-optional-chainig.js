var _a;
var person = {
    name: 'Ulby tv',
};
(_a = person.address) === null || _a === void 0 ? void 0 : _a.street;
function prepareUser(user) {
    var _a;
    // @ts-ignore
    console.log((_a = user.address) === null || _a === void 0 ? void 0 : _a.street);
}
prepareUser({ name: '123' });
