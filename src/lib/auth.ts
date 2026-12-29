export function getAppRedirect(user: { email?: string | null } | null): "/sign-in" | null {
  return user ? null : "/sign-in";
}
