import { createSlice, isAnyOf, type PayloadAction } from "@reduxjs/toolkit";
import { loginAuth, logoutAuth } from "./thunk";
import { socialAuth } from "./socialAuth";

export interface AuthPayload {
  token: string;
  role: string;
  status: boolean;
}

export interface AuthState {
  loading: boolean;
  error: string | null;
  auth: AuthPayload | null;
}

/**
 * One key, one storage, defined once. Every read and write goes through these,
 * so the "write here, delete there" mismatch cannot happen again. Your axios
 * interceptor must read AUTH_KEY from sessionStorage too.
 */
export const AUTH_KEY = "token";
export const AUTH_DATA = "responce";
const readStoredAuth = (): AuthPayload | null => {
  try {
    const raw = sessionStorage.getItem(AUTH_KEY);
    return raw ? (JSON.parse(raw) as AuthPayload) : null;
  } catch {
    return null;
  }
};

const initialState: AuthState = {
  loading: false,
  error: null,
  auth: readStoredAuth(),
};

const authSlice = createSlice({
  name: "authlogin",
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },

    setError(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },

    updateToken(state, action: PayloadAction<{ token: string }>) {
      if (!state.auth) return;
      state.auth.token = action.payload.token;
      sessionStorage.setItem(AUTH_KEY, JSON.stringify(state.auth.token));
      sessionStorage.setItem(AUTH_DATA, JSON.stringify(state.auth));
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(logoutAuth.pending, (state) => {
        state.loading = true;
      })

      .addMatcher(isAnyOf(loginAuth.pending, socialAuth.pending), (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        isAnyOf(loginAuth.fulfilled, socialAuth.fulfilled),
        (state, action: PayloadAction<AuthPayload>) => {
          state.loading = false;
          state.error = null;
          state.auth = action.payload;
          sessionStorage.setItem(
            AUTH_KEY,
            JSON.stringify(action.payload.token),
          );
 
          sessionStorage.setItem(AUTH_DATA, JSON.stringify(action.payload));
        },
      )
      .addMatcher(
        isAnyOf(loginAuth.rejected, socialAuth.rejected),
        (state, action: PayloadAction<any>) => {
          state.loading = false;
          state.auth = null;
          state.error =
            action.payload?.message ??
            (typeof action.payload === "string" ? action.payload : null) ??
            "Login failed";
        },
      )

      .addMatcher(
        isAnyOf(logoutAuth.fulfilled, logoutAuth.rejected),
        (state) => {
          state.loading = false;
          state.error = null;
          state.auth = null;
          sessionStorage.removeItem(AUTH_KEY);
          sessionStorage.removeItem(AUTH_DATA);
        },
      );
  },
});

export const { clearError, setError, updateToken } = authSlice.actions;
export default authSlice.reducer;
