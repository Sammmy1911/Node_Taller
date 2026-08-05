import { UserDocuments, UserInput, UserModel } from "./user.model";

class UserService{
    //Uso una promesa para temas de bases de datos o consultas de api
    //Es decir llamados asincronos
    //then() Es cuando se resuelve una promesas se hace lo siguiente
    public getAll(): Promise<UserDocuments[]>{
        return UserModel.find();
    }
    // Promise<UserDocuments> Lo que devuelve la base de datos, una promesa y el user Document
    //Uso User intput porque es lo que la ase de datos debe devolver
    public create(UserInput: UserInput): Promise<UserDocuments>{
        return UserModel.create(UserInput);
    }

}

export const userService = new UserService();