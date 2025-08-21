import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import config from "../config/config";
import { logOut, setCredentials } from "./auth/slice";

const baseQuery = fetchBaseQuery({
  baseUrl: config.api.base,
  prepareHeaders: (headers, { getState }: any) => {
    const token = getState().persistedReducer.auth.tokens?.access?.token;
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
  let result = await baseQuery(args, api, extraOptions);

  if (
    (result?.error?.status === 401 || result?.error?.status == 403) &&
    args.url !== config.api.url.login
  ) {
    const refreshResult = await baseQuery(
      {
        url: config.api.url.refresh,
        method: "POST",
        body: {
          refreshToken:
            api.getState().persistedReducer.auth.tokens?.refresh?.token,
        },
      },
      api,
      extraOptions
    );
    if (refreshResult?.data) {
      api.dispatch(setCredentials({ ...refreshResult.data }));
      result = await baseQuery(args, api, extraOptions);
    } else {
      api.dispatch(logOut({}));
    }
  }

  return result;
};

export const apiSlice: any = createApi({
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    "About",
    "Testimonial",
    "Portfolio",
    "Blog",
    "Services",
    "Faqs",
    "WhyChooseUS",
    "WeHelp",
    "Teams",
    "HeroText",
  ],
  endpoints: (_builder) => ({}),
});
