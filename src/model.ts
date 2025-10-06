import { prisma } from "./db/prisma.js";
import {type User } from "@prisma/client";

/* interface User{
    id?: number;
    name: string;
    email: string;
    birthDate: string;
    password: string;
} */

export const createUser = async (user: Omit<User, "id" | "createdAt" | "updatedAt">) => {
    // A controller.ts-ben még nincs a függvény elkészítve!!!!
    const newUser = await prisma.user.create({data:user, select: {id:true, password:true, createdAt:true, updatedAt:true}});

    return user;
}