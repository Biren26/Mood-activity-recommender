export type UserCreate = {
    name: string;
    email: string;
    password: string;
};

export type UserOut = {
    id: number;
    name: string;
    email: string;
};

export type UserLogin = {
    email: string;
    password: string;
}