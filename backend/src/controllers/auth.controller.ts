import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { success, error } from '../utils/responseFormatter';
import UserModel from '../models/User.model';
import { hashPassword, comparePassword } from '../services/auth/passwordService';
import { generateAccessToken, generateRefreshToken } from '../services/auth/tokenService';

export const signup = asyncHandler(async (req: Request, res: Response) => {
  const { fullName, email, password, phoneNumber } = req.body;

  const existingUser = await UserModel.findOne({ email });
  if (existingUser) {
    return error(res, 409, 'An account with this email already exists');
  }

  const hashedPassword = await hashPassword(password);
  const user = await UserModel.create({ fullName, email, password: hashedPassword, phoneNumber });

  const accessToken = generateAccessToken({ userId: user._id.toString(), role: user.role });
  const refreshToken = generateRefreshToken({ userId: user._id.toString(), role: user.role });

  return success(res, 201, 'Account created successfully', {
    user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role },
    accessToken,
    refreshToken,
  });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await UserModel.findOne({ email }).select('+password');
  if (!user) {
    return error(res, 401, 'Invalid email or password');
  }

  const isPasswordValid = await comparePassword(password, user.password);
  if (!isPasswordValid) {
    return error(res, 401, 'Invalid email or password');
  }

  const accessToken = generateAccessToken({ userId: user._id.toString(), role: user.role });
  const refreshToken = generateRefreshToken({ userId: user._id.toString(), role: user.role });

  return success(res, 200, 'Login successful', {
    user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role },
    accessToken,
    refreshToken,
  });
});

export const forgotPassword = asyncHandler(async (req: Request, res: Response) => {
  const { email } = req.body;
  const user = await UserModel.findOne({ email });

  // Always return success regardless of whether user exists — avoids leaking which emails are registered
  if (user) {
    // TODO: generate reset token, send via emailService
  }

  return success(res, 200, 'If an account exists, a reset link has been sent');
});

export const resetPassword = asyncHandler(async (req: Request, res: Response) => {
  const { token, newPassword } = req.body;
  // TODO: verify reset token, find user, update password
  return success(res, 200, 'Password reset successfully');
});