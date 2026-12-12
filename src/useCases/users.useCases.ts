import { userServices } from "../services/users.service";
import { User } from "../types/user";
import bcryptjs from "bcryptjs";

const userUseCases = {
    create: async (user: User) => {
        const userFound = await userServices.findByEmail(user.email);
        if (userFound) {
            throw new Error('USER-ALREADY-EXISTS')
        }
        const salt = bcryptjs.genSaltSync(10);
        const passwordHashed = await bcryptjs.hash(user.password, salt);
        userServices.create({
            ...user,
            password: passwordHashed,
        })
    }
}

export {
    userUseCases
}