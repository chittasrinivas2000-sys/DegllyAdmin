import config from "../../config/config";
import {
  ForgotPassword,
  LoginRequest,
  ResetPassword,
  verifyOtp,
} from "../../models/Auth";
import { apiSlice } from "../api";

export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder: any) => ({
    login: builder.mutation({
      query: (credentials: LoginRequest) => ({
        url: config.api.url.login,
        method: "POST",
        body: { ...credentials },
      }),
    }),
    forgotPassword: builder.mutation({
      query: (credentials: ForgotPassword) => ({
        url: config.api.url.forgotpassword,
        method: "POST",
        body: { ...credentials },
      }),
    }),
    changePassword: builder.mutation({
      query: (credentials: LoginRequest) => ({
        url: config.api.url.changePassword,
        method: "POST",
        body: { ...credentials },
      }),
    }),
    verifyOtp: builder.mutation({
      query: (credentials: verifyOtp) => ({
        url: config.api.url.verifyOtp,
        method: "POST",
        body: { ...credentials },
      }),
    }),
    resetPassword: builder.mutation({
      query: (credentials: ResetPassword) => ({
        url: config.api.url.resetPassword,
        method: "POST",
        body: { ...credentials },
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useForgotPasswordMutation,
  useChangePasswordMutation,
  useVerifyOtpMutation,
  useResetPasswordMutation,
} = authApiSlice;
