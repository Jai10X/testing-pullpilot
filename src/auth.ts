// src/auth.ts

export function login(user?: { name: string }) {
  if (!user) {
    return "Guest";
  }

  return user.name;
}
