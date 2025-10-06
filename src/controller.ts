import  express  from "express";
import { createUser } from "./model.js";

export const postUser = async(req: express.Request, res: express.Response)=>{
    const newUser = {...req.body, birthdate: req.body.birthDate? new Date(req.body.birthDate):null}
    console.log(newUser)
    try{
        const user = await createUser(newUser)
        if(!user) res.status(400).json({error: "Email-címek ütközése"})
        res.status(201).json(user)
    }catch(error){
        res.status(500).json({error: "internal sever error"})
    }
} 