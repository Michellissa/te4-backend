import { UserModel } from "../models/user.models";

export const createUser = async (data: {
  name: string;
  email: string;
  isAdmin?: boolean;
}) => {
  return await UserModel.create(data);
};

export const findAllUsers = async () => {
  return await UserModel.find();
};

export const findUserById = async (id: string) => {
  return await UserModel.findById(id);
};

export const updateUser = async (
  id: string,
  data: Partial<{ name: string; email: string; isAdmin: boolean }>
) => {
  return await UserModel.findByIdAndUpdate(id, data, {
    new: true,
  });
};

export const deleteUser = async (id: string) => {
  return await UserModel.findByIdAndDelete(id);
};
