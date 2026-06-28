import type { AuthProvider } from "@refinedev/core";
// Local User type because generated GraphQL types may not be available in all environments
type User = {
  id?: string;
  name?: string;
  email?: string;
  phone?: string | null;
  jobTitle?: string | null;
  timezone?: string | null;
  avatarUrl?: string | null;
};

import { API_URL, dataProvider } from "./data";

export const authCredentials = {
  email: "danny@gmail.com",
  password: "demodemo",
};

export const authProvider: AuthProvider = {
  login: async ({ email, password }) => {
    
    try {
      const { data } = await dataProvider.custom({
        url: API_URL,
        method: "post",
        meta: {
          variables: { email, password },
          rawQuery: `
            mutation Login($email: String!, $password: String!) {
              login(loginInput: {
                email: $email,
                password: $password
              }) {
                accessToken
              }
            }
          `,
        },
      });

      localStorage.setItem("access_token", data.login.data);

      return {
        success: true,
        redirectTo: "/",
      };
    } catch (e) {
      const error = e as Error;

      return {
        success: false,
        error: {
          message: error.message ?? "Login failed",
          name: error.name ?? "Invalid email or password",
        },
      };
    }
  },

  logout: async () => {
    localStorage.removeItem("access_token");

    return {
      success: true,
      redirectTo: "/login",
    };
  },

  onError: async (error) => {
    if (error.statusCode === "UNAUTHENTICATED") {
      return { logout: true, redirectTo: "/login" };
    }
    return { };
  },

  check: async () => {
    const accessToken = localStorage.getItem("access_token");

    try {
      await dataProvider.custom({
        url: API_URL,
        method: "post",
        headers: accessToken
          ? { Authorization: `Bearer ${accessToken}` }
          : {},
        meta: {
          rawQuery: `
            query Me {
              me {
                name
              }
            }
          `,
        },
      });

      return { authenticated: true };
    } catch {
      return {
        authenticated: false,
        logout:true,
        redirectTo: "/login",
      };
    }
  },

  getIdentity: async () => {
    const accessToken = localStorage.getItem("access_token");

    try {
      const { data } = await dataProvider.custom<{ me: User }>({
        url: API_URL,
        method: "post",
        headers: accessToken
          ? { Authorization: `Bearer ${accessToken}` }
          : {},
        meta: {
          rawQuery: `
            query Me {
              me {
                id
                name
                email
                phone
                jobTitle
                timezone
                avatarUrl
              }
            }
          `,
        },
      });

      return data.me;
    } catch {
      return undefined;
    }
  },
};
