const ACCOUNTS_KEY = "carebridge.local.accounts";
const SESSION_KEY = "carebridge.local.session";

function readJson(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

async function hashPassword(password) {
  const encoded = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function nameFromEmail(email) {
  const name = email.split("@")[0].replace(/[._-]+/g, " ").trim();
  if (!name) return "CareBridge User";
  return name.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function getLocalAuthUser() {
  const session = readJson(SESSION_KEY, null);
  if (!session?.email) return null;
  return {
    id: session.id,
    email: session.email,
    full_name: session.full_name || nameFromEmail(session.email),
  };
}

export async function registerLocalAccount(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  const accounts = readJson(ACCOUNTS_KEY, {});
  if (accounts[normalizedEmail]) {
    const error = new Error("An account with this email already exists");
    error.status = 409;
    throw error;
  }

  const id = `local_${crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}_${Math.random()}`}`;
  accounts[normalizedEmail] = {
    id,
    email: normalizedEmail,
    full_name: nameFromEmail(normalizedEmail),
    password_hash: await hashPassword(password),
  };
  writeJson(ACCOUNTS_KEY, accounts);
  writeJson(SESSION_KEY, accounts[normalizedEmail]);
  return getLocalAuthUser();
}

export async function loginLocalAccount(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  const accounts = readJson(ACCOUNTS_KEY, {});
  const account = accounts[normalizedEmail];
  if (!account || account.password_hash !== await hashPassword(password)) {
    const error = new Error("Invalid email or password");
    error.status = 401;
    throw error;
  }
  writeJson(SESSION_KEY, account);
  return getLocalAuthUser();
}

export function logoutLocalAccount() {
  window.localStorage.removeItem(SESSION_KEY);
}
