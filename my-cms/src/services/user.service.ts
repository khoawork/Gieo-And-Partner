import { userRepository } from "@/repositories/user.repository";
import { toUserModel, type UserModel } from "@/models/user.model";
import { hashPassword, verifyPassword, signToken } from "@/lib/auth";
import type { CreateUserInput, UpdateUserInput } from "@/validators/user.validator";

export const userService = {
  async listUsers(): Promise<UserModel[]> {
    const users = await userRepository.findAll();
    return users.map(toUserModel);
  },

  async getUserById(id: string): Promise<UserModel | null> {
    const user = await userRepository.findById(id);
    return user ? toUserModel(user) : null;
  },

  async createUser(input: CreateUserInput): Promise<UserModel> {
    const existing = await userRepository.findByEmail(input.email);
    if (existing) {
      throw new Error("Email already exists");
    }
    const passwordHash = await hashPassword(input.password);
    const created = await userRepository.create({
      name: input.name,
      email: input.email,
      passwordHash,
      role: input.role,
      avatarUrl: input.avatarUrl || null,
      isActive: input.isActive,
    });
    return toUserModel(created);
  },

  async updateUser(id: string, input: UpdateUserInput): Promise<UserModel> {
    const existing = await userRepository.findById(id);
    if (!existing) {
      throw new Error("User not found");
    }
    const passwordHash = input.password
      ? await hashPassword(input.password)
      : undefined;

    const updated = await userRepository.update(id, {
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.email !== undefined ? { email: input.email } : {}),
      ...(passwordHash ? { passwordHash } : {}),
      ...(input.role !== undefined ? { role: input.role } : {}),
      ...(input.avatarUrl !== undefined
        ? { avatarUrl: input.avatarUrl || null }
        : {}),
      ...(input.isActive !== undefined ? { isActive: input.isActive } : {}),
    });
    return toUserModel(updated);
  },

  async deleteUser(id: string): Promise<void> {
    await userRepository.delete(id);
  },

  async authenticate(email: string, password: string) {
    const user = await userRepository.findByEmail(email);
    if (!user || !user.isActive) {
      throw new Error("Invalid credentials");
    }
    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      throw new Error("Invalid credentials");
    }
    const token = await signToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });
    return { user: toUserModel(user), token };
  },
};
