import express from 'express';
import { createUser, getUsers, removeUser } from './model.js';

export const getAllUsers = async (req: express.Request, res: express.Response) => {
    try {
        const AllUsers = await getUsers();
        res.status(200).json(AllUsers);
    } catch (error) {
        res.status(500).json({error: "Internal server error"});
    }
}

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

export const deleteUser = async (req: express.Request, res: express.Response) => {
    const id = req.params.id ? parseInt(req.params.id!, 10) : null;
    let row;
    try{
        if (!id)
            return res.status(404).json({error: "Id not found!"});
        row = await removeUser(id);
        console.log(row);  // A töröl user adatai, ha nincs mit törölni, akkor undefined!
        if(!row) return res.status(404).json({error:"Felhasználó nem talalhato"})
        return res.status(200).json({message: "Successfuly delete", deleteUser:row});
    }catch(error) {
        return res.status(500).json({error: "Internal server error"});
    }
}

export const updateFullUser = async ( req: express,Request, res: express.Response)=>{
    const{name, email, birthDate, password}= req.body;
    const id = req.params.id ? Number(req.params.id) : null
    if(!name || !email || !birthDate || !password)
        return res
    return res.status(404).json({error: ""})
    const date ={...req.body, birthDate: bDate}
    const updatedUser= await updateFullUser(data, id)
}