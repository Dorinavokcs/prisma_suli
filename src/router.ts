import { Router } from "express";
import {postUser} from "./controller.js"

const router = Router();

router.post("/user", postUser);

export default router;