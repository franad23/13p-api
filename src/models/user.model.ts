import { model, Schema } from "mongoose";
import type { Role, User } from "../types/user";

const userSchema = new Schema<User>(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        lastname: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true
        },
        password: {
            type: String,
            required: true
        },
        active: {
            type: Boolean,
            default: false
        },
        role: {
            type: String,
            enum: ["admin", "client"] as Role[],
            default: "client" as Role
        }
    },
    {
        timestamps: true
    }
);

const UserModel = model<User>("User", userSchema);

export {
    UserModel
};
