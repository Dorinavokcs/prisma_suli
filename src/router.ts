import { Router } from "express";
import {deleteUser, getAllUsers, postUser} from "./controller.js";

const router = Router();

router.post("/user", postUser);
router.get("/users", getAllUsers);
router.delete("/user/:id", deleteUser)
router.put("/users/:id", updateFullUser)

export default router;