import type { NextAuthConfig } from 'next-auth';
 
export const authConfig = {
  // Define secret via environment variables. Prefer `NEXTAUTH_SECRET`,
  // fall back to `AUTH_SECRET` for compatibility.
  // Auth.js requires a secret to sign/encrypt tokens and cookies.
  secret: process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET,
  pages: {
    signIn: '/login',
    // On auth errors, send users to the dashboard instead of an error page
    error: '/dashboard',
  },
  callbacks: {
    // Allow access to pages even when not authenticated so users
    // are redirected to the dashboard regardless of auth state.
    authorized() {
      return true;
    },
    // Ensure any redirect that would point to an error page instead lands on /dashboard
    redirect({ url, baseUrl }) {
      try {
        if (typeof url === 'string' && (url.includes('/error') || url.includes('error='))) {
          return `${baseUrl}/dashboard`;
        }
      } catch (e) {
        // ignore and fallthrough to default
      }
      if (url?.startsWith('/')) return `${baseUrl}${url}`;
      try {
        if (new URL(url).origin === baseUrl) return url;
      } catch {}
      return baseUrl;
    },
  },
  providers: [], // Add providers with an empty array for now
} satisfies NextAuthConfig;
