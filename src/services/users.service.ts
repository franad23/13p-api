import { randomInt } from "node:crypto";
import type { Role, User, UserDB } from "../types/user";

const userDB: UserDB[] = [];

const userServices = {
    create: (user: User) => {
        userDB.push({
            id: randomInt(1, 1_000_000),
            ...user
        })
    },
    findByEmail: (email: string): UserDB | null => {
        const userFound = userDB.find(user => user.email === email);
        if (!userFound) {
           return null; 
        };
        return userFound;
    },
    list: () => {
        return userDB;
    }
}

export {
    userServices
}