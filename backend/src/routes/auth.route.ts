import { Router, Request, Response, NextFunction } from "express";
import { firebaseLoginController } from "../controllers/auth.controller";

export const authRoutes = Router();

authRoutes.post("/firebase", firebaseLoginController);

authRoutes.post("/logout", (req: Request, res: Response, next: NextFunction) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    (req as any).session = null;
    res.status(200).json({ message: "Logged out successfully" });
  });
});