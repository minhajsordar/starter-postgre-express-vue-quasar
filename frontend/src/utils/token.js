export const setToken = (key, value) => localStorage.setItem(key, value);
export const getToken = (key) => localStorage.getItem(key) || null;
export const removeToken = (key) => localStorage.removeItem(key);

export default { setToken, getToken, removeToken };
