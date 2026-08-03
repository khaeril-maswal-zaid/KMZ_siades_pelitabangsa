import Cookies from "js-cookie";

const TOKEN_KEY = "simdatuk_token";
export const AUTH_UNAUTHORIZED_EVENT = "pmb:auth-unauthorized";
const AUTH_CHANGED_EVENT = "pmb:auth-changed";

function notifyAuthChanged() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
  }
}

export const auth = {
  setToken(token: string) {
    Cookies.set(TOKEN_KEY, token, {
      expires: 7,
      path: "/",
      sameSite: "lax",
      secure:
        typeof window !== "undefined"
          ? window.location.protocol === "https:"
          : process.env.NODE_ENV === "production",
    });
    notifyAuthChanged();
  },

  getToken() {
    return Cookies.get(TOKEN_KEY);
  },

  removeToken() {
    Cookies.remove(TOKEN_KEY, {
      path: "/",
    });
    notifyAuthChanged();
  },

  isAuthenticated() {
    return !!Cookies.get(TOKEN_KEY);
  },

  subscribe(listener: () => void) {
    if (typeof window === "undefined") {
      return () => undefined;
    }

    window.addEventListener(AUTH_CHANGED_EVENT, listener);
    return () => window.removeEventListener(AUTH_CHANGED_EVENT, listener);
  },

  notifyUnauthorized() {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event(AUTH_UNAUTHORIZED_EVENT));
    }
  },
};
