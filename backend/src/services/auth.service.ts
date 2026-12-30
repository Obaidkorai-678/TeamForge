import mongoose from "mongoose";
import UserModel from "../models/user.model";
import AccountModel from "../models/account.model";
import WorkspaceModel from "../models/workspace.model";
import RoleModel from "../models/roles-permission.model";
import MemberModel from "../models/member.model";

import { Roles } from "../enums/role.enum";
import {
  BadRequestException,
  NotFoundException,
} from "../utils/appError";

import { ProviderEnum } from "../enums/account-provider.enum";

export const loginOrCreateFirebaseUserService = async (data: {
  firebaseUid: string;
  email: string;
  displayName: string;
  picture?: string;
}) => {
  const {
    firebaseUid,
    email,
    displayName,
    picture,
  } = data;

  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    let user = await UserModel.findOne({
      email,
    }).session(session);

    if (!user) {
      user = new UserModel({
        email,
        name: displayName,
        profilePicture: picture || null,
      });

      await user.save({ session });

      const account = new AccountModel({
        userId: user._id,
        provider: ProviderEnum.GOOGLE,
        providerId: firebaseUid,
      });

      await account.save({ session });

      const workspace = new WorkspaceModel({
        name: "My Workspace",
        description: `Workspace created for ${user.name}`,
        owner: user._id,
      });

      await workspace.save({ session });

      const ownerRole = await RoleModel.findOne({
        name: Roles.OWNER,
      }).session(session);

      if (!ownerRole) {
        throw new NotFoundException("Owner role not found");
      }

      const member = new MemberModel({
        userId: user._id,
        workspaceId: workspace._id,
        role: ownerRole._id,
        joinedAt: new Date(),
      });

      await member.save({ session });

      user.currentWorkspace =
        workspace._id as mongoose.Types.ObjectId;

      await user.save({ session });
    }

    await session.commitTransaction();

    return {
      user: user.omitPassword(),
    };
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};