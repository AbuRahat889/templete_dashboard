import {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  createApi,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { RootState } from "../store/store";
import { logout, setAccessToken } from "../slices/authSlice";

const baseApiHandler = () => {
  return "https://apipatrick.smtsigma.com/api/v1";
};

/**
 * Normal Base Query
 */
const baseQuery = fetchBaseQuery({
  baseUrl: baseApiHandler(),
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

/**
 * Auto Refresh Base Query
 */

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  /**
   * If access token expired
   */
  if (result.error && result.error.status === 401) {
    const refreshResult = await baseQuery(
      {
        url: "/auth/refresh-token",
        method: "POST",
      },
      api,
      extraOptions,
    );

    if (refreshResult.data) {
      const accessToken = (refreshResult.data as any).data.accessToken;
 
      api.dispatch(setAccessToken(accessToken));

      /**
       * Retry previous request
       */
      result = await baseQuery(args, api, extraOptions);
    } else {
      api.dispatch(logout());
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "api",

  baseQuery: baseQueryWithReauth,

  endpoints: () => ({}),

  tagTypes: ["auth"],
});
