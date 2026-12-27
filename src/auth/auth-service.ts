import type {
  AuthResult,
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  VerifyOtpPayload,
} from './types';

const wait = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

// Temporary UI-only implementations. Replace the bodies with real API calls later.
export async function login(payload: LoginPayload): Promise<AuthResult> {
  await wait();
  void payload;
  return { success: true };
}

export async function register(payload: RegisterPayload): Promise<AuthResult> {
  await wait();
  void payload;
  return { success: true };
}

export async function forgotPassword(payload: ForgotPasswordPayload): Promise<AuthResult> {
  await wait();
  void payload;
  return { success: true };
}

export async function verifyOtp(payload: VerifyOtpPayload): Promise<AuthResult> {
  await wait();
  void payload;
  return { success: true };
}

export async function resendOtp(identifier: string): Promise<AuthResult> {
  await wait();
  void identifier;
  return { success: true };
}

export async function resetPassword(payload: ResetPasswordPayload): Promise<AuthResult> {
  await wait();
  void payload;
  return { success: true };
}
