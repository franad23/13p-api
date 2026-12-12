enum Role {
    admin = 'admin',
    client = 'client'
}

interface UserDB extends User {
    id: number
}

interface User {
    name: string,
    lastname: string,
    email: string,
    password: string
    active: boolean,
    role: Role
}


export type {
    User,
    Role,
    UserDB
}