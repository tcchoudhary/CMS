const TOKEN_KEY = "app_auth_token";

export const setSession = (token: string) => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const getSession = () => {
  return localStorage.getItem(TOKEN_KEY);
};

export const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY);
};
