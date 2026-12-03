import { updateSession } from '@/lib/supabase/proxy';
import { type NextRequest } from 'next/server';

export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - Any paths that contain a file extension (e.g. /api/file.png)
     * - The root path (/) to avoid proxying the homepage
     *
     * This ensures that the proxy only runs for requests that are likely to require session management.
     *
     * This includes requests to all pages in the /app directory, API routes, and root-level files.
     * You can add more paths to exclude from the proxy by adding them to the negative lookahead regex.
     * For example, to exclude the /public directory, you could add `(?!/public)` to the regex.
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$|^/$).*)',
  ],
};
