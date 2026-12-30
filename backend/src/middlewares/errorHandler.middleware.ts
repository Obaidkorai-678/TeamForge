// import { ErrorRequestHandler } from "express";
// import { HTTPSTATUS } from "../config/http.config";

// export const errorHandler: ErrorRequestHandler = (
//   error,
//   req,
//   res,
//   next
// ): any => {
//   console.error(`Error Occured on PATH: ${req.path} `, error);

//   if (error instanceof SyntaxError) {
//     return res.status(HTTPSTATUS.BAD_REQUEST).json({
//       message: "Invalid JSON format. Please check your request body.",
//     });
//   }

//   return res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
//     message: "Internal Server Error",
//     error: error?.message || "Unknow error occurred",
//   });
// };

import { ErrorRequestHandler } from "express";
import { HTTPSTATUS } from "../config/http.config";

export const errorHandler: ErrorRequestHandler = (
  error,
  req,
  res,
  next
): any => {
  console.error(`Error occurred on PATH: ${req.path}`, error);

  if (error instanceof SyntaxError) {
    return res.status(HTTPSTATUS.BAD_REQUEST).json({
      message: "Invalid JSON format. Please check your request body.",
    });
  }

  const statusCode =
    error?.statusCode ?? error?.status ?? HTTPSTATUS.INTERNAL_SERVER_ERROR;

  return res.status(statusCode).json({
    message: error?.message || "Unknown error occurred",
    errorCode: error?.errorCode,
  });
};