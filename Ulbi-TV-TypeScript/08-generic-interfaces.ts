// Generic Interfaces
// Создание переиспользуемых типов с параметрами

interface User {
    username: string;
    id?: string;
    createAt?: string;
}

interface Article {
    title: string;
}

interface ApiResponse<DataType extends User> {
    status?: 'error' | 'success';
    meta?: string;
    requestId?: string;
    data: DataType;
}

const response: ApiResponse<User> = {
    data: {
        username: 'KWTPUB',
    },
};

interface Tree<T> {
    id: string;
    value: T;
    children: Tree<T>[] | null;
}

const treeNode: Tree<User> = {
    id: '10',
    value: {
        username: '123',
    },
    children: [
        {
            id: '11',
            value: {
                username: '234',
            },
            children: null,
        },
    ],
};

