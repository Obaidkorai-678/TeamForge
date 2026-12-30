// import { NextFunction, Request, Response } from "express";
// import { auth as firebaseAuth } from "../config/firebase";
// import { UnauthorizedException } from "../utils/appError";

// export const firebaseAuthMiddleware = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const authHeader = req.headers.authorization;

//     if (!authHeader?.startsWith("Bearer ")) {
//       throw new UnauthorizedException(
//         "Firebase authentication token is missing"
//       );
//     }

//     const token = authHeader.split("Bearer ")[1];

//     const decodedToken = await (
//       firebaseAuth as typeof firebaseAuth & {
//         verifyIdToken(token: string): Promise<unknown>;
//       }
//     ).verifyIdToken(token);

//     (req as Request & { firebaseUser: typeof decodedToken }).firebaseUser =
//       decodedToken;

//     next();
//   } catch (error) {
//     next(
//       new UnauthorizedException(
//         "Invalid or expired Firebase authentication token"
//       )
//     );
//   }
// };

import "../config/firebase-admin-config";
import { getAuth, DecodedIdToken } from "firebase-admin/auth";
import { NextFunction, Request, Response } from "express";
import { UnauthorizedException } from "../utils/appError";

export const firebaseAuthMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      throw new UnauthorizedException("Firebase authentication token is missing");
    }

    const token = authHeader.slice(7).trim();
    const decoded: DecodedIdToken = await getAuth().verifyIdToken(token);

    (req as Request & { firebaseUser?: DecodedIdToken }).firebaseUser = decoded;
    next();
  } catch (error) {
    next(
      new UnauthorizedException("Invalid or expired Firebase authentication token")
    );
  }
};