var Color = {
    RED: 'red',
    GREEN: 'green',
    BLUE: 'blue'
};
var Color3;
(function (Color3) {
    Color3[Color3["RED"] = 0] = "RED";
    Color3[Color3["GREEN"] = 1] = "GREEN";
    Color3[Color3["BLUE"] = 5] = "BLUE";
    Color3[Color3["YELLOW"] = 6] = "YELLOW";
})(Color3 || (Color3 = {}));
console.log(Color3[0]);
function setColor(color) {
}
function prepareUser(user) {
}
var user1 = {
    age: 25,
    username: 'kwtpub'
};
var user2 = {
    age: 40,
    username: 'Petr'
};
prepareUser(user1);
prepareUser(user2);
// При ENUM все что выше работать не будет 
var Enum1;
(function (Enum1) {
    Enum1["RED"] = "red";
})(Enum1 || (Enum1 = {}));
var Enum2;
(function (Enum2) {
    Enum2["RED"] = "red";
})(Enum2 || (Enum2 = {}));
// function prepareUser(user: Enum1) {
//
// }
