import express from 'express';
import { createUser } from './model.js';

export const postUser = async (req: express.Request, res: express.Response) => {
    // console.log("req.body tartalma: ", req.body);
    const { name, email, password } = req.body;
    if ( !name || !email || !password) {
        res.status(400).json({error: "Hiányos adatok"});
        // console.log("Adatok: ", name, email, password);
        return;
    }
    const newUser = {...req.body, birthDate: req.body.birthDate? new Date(req.body.birthDate): null}
    // console.log(newUser);
    try{
        const user = await createUser(newUser);
        if (!user) 
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({error: "Internal server error"});
    }
};