import * as authRoute from '../route';

// Re-export the handlers so the catch-all route `/api/auth/[...nextauth]`
// delegates to the existing `app/api/auth/route.ts` implementation.
export const GET = authRoute.GET;
export const POST = authRoute.POST;
