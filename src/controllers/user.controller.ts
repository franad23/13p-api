import { Request, Response } from "express";
import { userUseCases } from "../useCases/users.useCases";

const userControllers = {
    create: async (req: Request, res: Response) => {
        try {
            const userData = req.body; // JSON
            await userUseCases.create(userData);
            res.status(201).json({
                message: 'Usuario creado correctamente'
            })
        } catch (error: unknown) {
            if (error instanceof Error) {
                if (error.message === 'USER-ALREADY-EXISTS') {
                    res.status(400).json({
                        message: 'Usuario ya existe, si no recuerda la contraseña la puede recuperar.'
                    })
                }
            }
            res.status(500).json({
                message: 'Error interno del servidor.'
            })
        }
    }
}

export {
    userControllers
}