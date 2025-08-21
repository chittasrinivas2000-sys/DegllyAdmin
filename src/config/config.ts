const config = {
  api: {
    base: import.meta.env.VITE_API_BASE,
    imageBase: import.meta.env.VITE_API_IMAGE,
    url: {
      login: "auth/login",
      refresh: "auth/refresh-tokens",
      media: "images/avatar-upload",
      users: "users",
      subscriptions: "subscriptions",
      forgotpassword: "auth/forgot-password-otp",
      verifyOtp: "auth/verify-otp",
      resetPassword: "auth/change-password-otp",
      changePassword: "auth/change-password",
      refreshtokens: "auth/refresh-tokens",
    },
  },
};

export default config;
