// Enum и Exhaustive Checking
// never тип для проверки что все кейсы обработаны

enum Value {
    FIRST,
    SECOND,
    THIRD,
}

function fn(value: Value) {
    switch (value) {
        case Value.FIRST:
            return value;
        case Value.SECOND:
            return value;
        default:
            const exhaustiveCheck: never = value; // Ошибка если не все кейсы обработаны
            return value;
    }
}

