export type CreateUser = {
    name: string;
    email: string;
    password: string;
};

export type UserOut = {
    id: number;
    name: string;
    email: string;
};