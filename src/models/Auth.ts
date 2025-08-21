export interface LoginRequest {
  email: string;
  password: string;
}

export interface ForgotPassword {
  email: string;
}

export interface ChangePassword {
  newPassword: string;
  oldPassword: string;
}

export interface ResetPassword {
  email?: string;
  password: string;
}

export interface verifyOtp {
  otp: string;
  email?: string;
}

export interface RefreshToken {
  refreshToken: string;
}
