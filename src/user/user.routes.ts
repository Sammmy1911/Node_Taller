import express, { Request, response, Response } from "express";
import { userController } from "./user.controller";
const router = express.Router();
router.get("/", userController.getOne);
router.get("/:id", userController.getAll);
router.post("/", userController.create)
router.put("/:id", userController.update);
router.delete("/:id", userController.delete);



//router.get("/:id", (req: Request, res: Response)=>{res.send
   // ('get user with id ${req.params.id}')});
    //Como las variables vienen dentro del body,
    //necesitamso obtener esas variable para el 
    //Post y put 
//router.post("/", (req: Request, res: Response)=>{res.send(req.body)});
//router.put("/:id", (req: Request, res: Response)=>
 //   {req.body.id = req.params.id});
//router.delete("/:id", (req: Request, res: Response)=>{res.send("get all users")});

//Esto es como para traer valores del 
//params y el body por un tema de que 
// necesito ambos para
//la alteracion
//router.put("/:id", (req: Request, res: Response)=>
    //{req.body.id = req.params.id});
export default router;