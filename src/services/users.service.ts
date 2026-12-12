import { randomInt } from "node:crypto";
import type { Role, User } from "../types/user";
import { UserModel } from "../models/user.model";


const userServices = {
    create: async (user: User) => {
        await UserModel.create(user);
    },
    findByEmail: async (email: string): Promise<User | null> => {
        const userFound = await UserModel.findOne({
            email
        })
        return userFound
    },
    list: async (): Promise<User[]> => {
        return await UserModel.find();
    }
}

export {
    userServices
}