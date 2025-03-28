import { Router } from "express";
import { signIn, signOut, signUp } from "../controllers/auth.controller";

const authRouter = Router();

authRouter.post('/sign-up',signIn);
authRouter.post('/sign-in', signUp);
authRouter.post('/sign-out', signOut);

export default authRouter;
