// src/slices/authSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define types for the login user and auth state
export interface LoginUser {
  email: string;
  name: string;
  id: string;
  role: string;
  phone?: string;
  avatar?: string;
}

export interface AuthState {
  user: LoginUser | null;
  isAuthenticated: boolean;
  accessToken: string | null;
}

// Initial state for the auth slice
const initialState: AuthState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
};

// Create the auth slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<AuthState>) => {
      const { user } = action.payload;
      state.user = user;
      state.isAuthenticated = true;
    },
    setAccessToken: (state, action: PayloadAction<AuthState>) => {
      const { accessToken } = action.payload;
      state.accessToken = accessToken;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.accessToken = null;
    },
  },
});

export const { logout, setUser, setAccessToken } = authSlice.actions;
export default authSlice.reducer;

// Export the AuthState type to make it available in other files
