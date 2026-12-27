export type AuthFlow = 'register' | 'reset';

export type RegisterMethod = 'phone' | 'google' | 'apple';

export type LoginPayload = {
  identifier: string;
  password: string;
  remember: boolean;
};

export type RegisterPayload = {
  name: string;
  phone: string;
  email?: string;
  inviteCode?: string;
  password: string;
  acceptTerms: boolean;
  acceptOffers: boolean;
};

export type ForgotPasswordPayload = {
  identifier: string;
};

export type VerifyOtpPayload = {
  identifier: string;
  code: string;
  flow: AuthFlow;
};

export type ResetPasswordPayload = {
  identifier: string;
  password: string;
  confirmPassword: string;
};

export type AuthResult = {
  success: boolean;
  message?: string;
};
