import { createContext, useContext, useState } from 'react';

/*
  DEMO AUTH — users are stored in the browser's localStorage.
  This is fine for a college project, but a real shop needs a backend
  with hashed passwords.
*/
const AuthContext = createContext(null);
const USERS_KEY = 'uc_users';
const SESSION_KEY = 'uc_session';

const readUsers = () => {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY));
    if (Array.isArray(users) && users.length) return users;
  } catch {}
  const seed = [{ name: 'Demo Shopper', email: 'demo@urbanchic.com', password: 'demo123' }];
  localStorage.setItem(USERS_KEY, JSON.stringify(seed));
  return seed;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY)); } catch { return null; }
  });

  const register = ({ name, email, password }) => {
    const users = readUsers();
    const mail = email.trim().toLowerCase();
    if (users.some((u) => u.email === mail)) {
      return { ok: false, error: 'An account with this email already exists. Try logging in.' };
    }
    users.push({ name: name.trim(), email: mail, password });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { ok: true };
  };

  const login = (email, password) => {
    const found = readUsers().find(
      (u) => u.email === email.trim().toLowerCase() && u.password === password
    );
    if (!found) return { ok: false, error: 'Email or password is incorrect.' };
    const session = { name: found.name, email: found.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
    return { ok: true };
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
