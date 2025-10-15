// Interfaces и Readonly
// Определение структуры объектов с опциональными и readonly полями

interface Address {
    city?: string;
    street?: string;
    coords: number[];
}

type UserProfile = {
    firstname: string;
    readonly age: number;
    address: Address;
};

const user: UserProfile = {
    address: {
        coords: [5, 3],
    },
    firstname: 'kwtpub',
    age: 4,
};

// user.age = 5; // ERROR: readonly property

