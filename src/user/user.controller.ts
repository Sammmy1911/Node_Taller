import express, { Request, response, Response } from "express";
import { UserDocuments } from "./user.model";
import { userService } from "./user.services";
import { error } from "node:console";
import { UserInfo } from "node:os";

class UserController{
    public create (req: Request, res: Response){
        try{
            const user: UserDocuments = await userService.create(req.body as UserInput);
            res.status(201).json({message:"OK,", user});

        }catch{
            res.status(500).json({message: "error}", error});

        }
    }
    public async getAll(req: Request, res: Response){
        try{
            const user: UserDocuments[] = await userService.getAll();
            res.json({message: "OK", user});

        }catch{
            res.status(500).json({message: "error}", error});

        }
    };
    
    public getOne(req: Request, res: Response){
        res.send(`get user ${req.params.id}`)
    };
    
    public update(req: Request, res: Response){
        req.body.codigo = req.params.id;
        res.send(req.body);
    };
    
    public delete(req: Request, res: Response){
        res.send(`Delete user ${req.params.id}`)

    };

}

export const userController = new UserController();

