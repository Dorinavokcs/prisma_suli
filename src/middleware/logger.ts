import express, { type NextFunction } from "express";

export function reqLogger(req: express.Request, res: express.Response, next: NextFunction) {
    console.log("----------Új kérés érkezett --------------");
    console.log(`A kérés metódusa: ${req.method}`);
    console.log(`A kérés url-je: ${req.url}`);
    next();
}