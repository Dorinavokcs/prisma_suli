import { prisma } from "./db/prisma.js";
import { type User } from "@prisma/client";

/* interface User{
    id?: number;
    name: string;
    email: string;
    birthDate: string;
    password: string;
} */

export const createUser = async (user: Omit<User, "id" | "createdAt" | "updatedAt">) => {
    // A controller.ts-ben még nincs a függvény elkészítve!!!!
    let newUser;
    let test;
    try{
        test = await prisma.user.findUnique({where: {email: user.email}});
        if (!test) {
            newUser = await prisma.user.create({data: user, select: {name: true, email: true, birthDate: true}});
        }        
    } catch (error) {
        return newUser;
    }  
    return newUser;
}

export const getUsers = async () => {
    let users;
    try{
        users = await prisma.user.findMany();
        return users;
    } catch(error) {
        return users;
    }   
}

export const removeUser = async (id: number) => {
    let delUser;
       delUser = await prisma.user.delete({where: { id }});
       return delUser;
}