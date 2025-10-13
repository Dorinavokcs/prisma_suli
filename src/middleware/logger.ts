import express from"express";

export function reqLogger(req: express.Request, res:express.Response,next:Function)
{
     console.log("--------------------Új kérés érkezetett------------------------")
     console.log(`A kérés metódusa: ${req.method}`)
     console.log(`A kérés url-je:${req.url}`)
}