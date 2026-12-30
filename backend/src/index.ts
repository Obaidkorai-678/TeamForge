// import "dotenv/config";
// import express, { NextFunction, Request, Response } from "express";
// import cors from "cors";
// import session from "cookie-session";
// import { config } from "./config/app.config";
// import { errorHandler } from "./middlewares/errorHandler.middleware";
// import { HTTPSTATUS } from "./config/http.config";
// import { connect } from "node:http2";
// import connectDatabase from "./config/database.config";
// import { asyncHandler } from "./middlewares/asyncHandler.middleware";
// import { BadRequestException } from "./utils/appError";
// import { ErrorCodeEnum } from "./enums/error-code.enum";
// import userRoutes from "./routes/user.route";
// import { authRoutes } from "./routes/auth.route";
//  import isAuthenticated from "./middlewares/isAuthenticated.middleware";

// const app = express();
// const BASE_PATH = config.BASE_PATH;

// app.use(express.json());

// app.use(express.urlencoded({ extended: true }));
// app.use(
//   session({
//     name: "session",
//     keys: [config.SESSION_SECRET],
//     maxAge: 24 * 60 * 60 * 1000,
//     secure: config.NODE_ENV === "production",
//     httpOnly: true,
//     sameSite: "lax",
//   })
// );

// app.use(
//   cors({
//     origin: config.FRONTEND_ORIGIN,
//     credentials: true,
//   })
// );

// app.get(
//   `/`,
//   asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
//     throw new BadRequestException("This is a bad request",
//       ErrorCodeEnum.AUTH_INVALID_TOKEN
//     );
//     return res.status(HTTPSTATUS.OK).json({
//       message: "Hello Subscribe to the channel & share",
//     });
//   })
// );

// app.use(`${BASE_PATH}/auth`, authRoutes);
// app.use(`${BASE_PATH}/user`, isAuthenticated, userRoutes);
// app.use(errorHandler);

//  app.listen(config.PORT, async () => {
//   console.log(`Server listening on port 
//     ${config.PORT} 
//     in ${config.NODE_ENV}`);
//     await connectDatabase();
// });



import "dotenv/config";
import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import session from "cookie-session";
import passport from "passport";
import "./config/passport.config";
import { config } from "./config/app.config";
import { errorHandler } from "./middlewares/errorHandler.middleware";
import { HTTPSTATUS } from "./config/http.config";
import connectDatabase from "./config/database.config";
import { asyncHandler } from "./middlewares/asyncHandler.middleware";
import userRoutes from "./routes/user.route";
import { authRoutes } from "./routes/auth.route";
import memberRoutes from "./routes/member.route";
import projectRoutes from "./routes/project.route";
import taskRoutes from "./routes/task.route";
import workspaceRoutes from "./routes/workspace.route";
import isAuthenticated from "./middlewares/isAuthenticated.middleware";

const app = express();
const BASE_PATH = config.BASE_PATH;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 1. CORS
app.use(
  cors({
    origin: config.FRONTEND_ORIGIN,
    credentials: true,
  })
);

// 2. Session
app.use(
  session({
    name: "session",
    keys: [config.SESSION_SECRET],
    maxAge: 24 * 60 * 60 * 1000,
    secure: config.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "lax",
  })
);

// 3. cookie-session + Passport 0.6+ compatibility shim
app.use((req: any, res: Response, next: NextFunction) => {
  if (req.session && !req.session.regenerate) {
    req.session.regenerate = (cb: any) => cb();
  }
  if (req.session && !req.session.save) {
    req.session.save = (cb: any) => cb();
  }
  next();
});

// 4. Passport
app.use(passport.initialize());
app.use(passport.session());

// 5. Routes
app.get(
  `/`,
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    return res.status(HTTPSTATUS.OK).json({
      message: "Hello Subscribe to the channel & share",
    });
  })
);

app.use(`${BASE_PATH}/auth`, authRoutes);
app.use(`${BASE_PATH}/user`, isAuthenticated, userRoutes);
app.use(`${BASE_PATH}/workspace`, isAuthenticated, workspaceRoutes);
app.use(`${BASE_PATH}/member`, isAuthenticated, memberRoutes);
app.use(`${BASE_PATH}/project`, isAuthenticated, projectRoutes);
app.use(`${BASE_PATH}/task`, isAuthenticated, taskRoutes);

// 6. Error handler (always last)
app.use(errorHandler);

app.listen(config.PORT, async () => {
  console.log(`Server listening on port ${config.PORT} in ${config.NODE_ENV}`);
  await connectDatabase();
});