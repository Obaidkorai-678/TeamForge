import passport from "passport";
import UserModel from "../models/user.model";

passport.serializeUser((user: any, done) => done(null, user._id.toString()));

passport.deserializeUser(async (id: string, done) => {
  try {
    const user = await UserModel.findById(id);
    done(null, user || false);
  } catch (err) {
    done(err);
  }
});