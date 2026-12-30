
// import "../config/firebase-admin-config";
// import { getAuth } from "firebase-admin/auth";
// import { NextFunction, Request, Response } from "express";
// import { loginOrCreateFirebaseUserService } from "../services/auth.service";
// import { HTTPSTATUS } from "../config/http.config";

// export const firebaseLoginController = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ): Promise<void> => {
//   try {
//     const authorization = req.headers.authorization;

//     const idToken =
//       (authorization?.startsWith("Bearer ")
//         ? authorization.slice(7).trim()
//         : undefined) || req.body?.idToken;

//     if (!idToken || typeof idToken !== "string") {
//       res.status(HTTPSTATUS.BAD_REQUEST).json({
//         message: "idToken is required",
//       });
//       return;
//     }

//     // ===== TEMPORARY DEBUG START (remove after fixing) =====
//     const cleanToken = idToken.trim();
//     const parts = cleanToken.split(".");
//     console.log("[DEBUG] token length:", cleanToken.length);
//     console.log("[DEBUG] token parts (should be 3):", parts.length);
//     console.log("[DEBUG] starts with eyJ:", cleanToken.startsWith("eyJ"));
//     console.log("[DEBUG] has quotes/spaces:", /["'\s]/.test(idToken));

//     if (parts.length === 3) {
//       try {
//         const payload = JSON.parse(
//           Buffer.from(parts[1], "base64url").toString("utf8")
//         );
//         console.log("[DEBUG] token aud:", payload.aud);
//         console.log("[DEBUG] token iss:", payload.iss);
//         console.log("[DEBUG] backend FIREBASE_PROJECT_ID:", process.env.FIREBASE_PROJECT_ID);
//         console.log("[DEBUG] aud matches backend:", payload.aud === process.env.FIREBASE_PROJECT_ID);
//         console.log("[DEBUG] expires at:", new Date(payload.exp * 1000).toISOString());
//         console.log("[DEBUG] now (server):", new Date().toISOString());
//         console.log("[DEBUG] expired:", payload.exp * 1000 < Date.now());
//         console.log("[DEBUG] sign-in provider:", payload.firebase?.sign_in_provider);
//       } catch {
//         console.log("[DEBUG] could not decode token payload");
//       }
//     }
//     // ===== TEMPORARY DEBUG END =====

//     let decoded;
//     try {
//       decoded = await getAuth().verifyIdToken(cleanToken);
//     } catch (error: any) {
//       console.error("[DEBUG] verifyIdToken failed");
//       console.error("[DEBUG] error.code:", error?.code);
//       console.error("[DEBUG] error.message:", error?.message);
//       res.status(HTTPSTATUS.UNAUTHORIZED).json({
//         message: "Invalid or expired token",
//         code: error?.code,
//       });
//       return;
//     }

//     if (!decoded.email) {
//       res.status(HTTPSTATUS.BAD_REQUEST).json({
//         message: "Email not found on token",
//       });
//       return;
//     }

//     const { user } = await loginOrCreateFirebaseUserService({
//       firebaseUid: decoded.uid,
//       email: decoded.email,
//       displayName: decoded.name || decoded.email.split("@")[0],
//       picture: decoded.picture,
//     });

//     req.logIn(user as Express.User, (err) => {
//       if (err) {
//         next(err);
//         return;
//       }

//       res.status(HTTPSTATUS.OK).json({
//         message: "Logged in successfully",
//         user,
//       });
//     });
//   } catch (error) {
//     console.error("Firebase login error:", error);
//     next(error);
//   }
// };








import "../config/firebase-admin-config";
import { getAuth } from "firebase-admin/auth";
import { NextFunction, Request, Response } from "express";
import { loginOrCreateFirebaseUserService } from "../services/auth.service";
import { HTTPSTATUS } from "../config/http.config";

export const firebaseLoginController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Get Firebase ID token from Authorization header or request body
    const authorization = req.headers.authorization;

    const idToken =
      (authorization?.startsWith("Bearer ")
        ? authorization.slice(7).trim()
        : undefined) || req.body?.idToken;

    if (!idToken || typeof idToken !== "string") {
      res.status(HTTPSTATUS.BAD_REQUEST).json({
        message: "idToken is required",
      });
      return;
    }

    // Verify Firebase ID token
    const decoded = await getAuth().verifyIdToken(idToken.trim());

    if (!decoded.email) {
      res.status(HTTPSTATUS.BAD_REQUEST).json({
        message: "Email not found on token",
      });
      return;
    }

    // Find or create user in the database
    const { user } = await loginOrCreateFirebaseUserService({
      firebaseUid: decoded.uid,
      email: decoded.email,
      displayName: decoded.name || decoded.email.split("@")[0],
      picture: decoded.picture,
    });

    // Establish Express session
    req.logIn(user as Express.User, (err) => {
      if (err) {
        next(err);
        return;
      }

      res.status(HTTPSTATUS.OK).json({
        message: "Logged in successfully",
        user,
      });
    });
  } catch (error: any) {
    console.error("Firebase login error:", error);

    // Handle invalid or expired Firebase tokens
    if (
      error?.code === "auth/argument-error" ||
      error?.code === "auth/id-token-expired" ||
      error?.code === "auth/invalid-id-token" ||
      error?.code === "auth/id-token-revoked"
    ) {
      res.status(HTTPSTATUS.UNAUTHORIZED).json({
        message: "Invalid or expired Firebase token",
        code: error.code,
      });
      return;
    }

    next(error);
  }
};
