import { NextResponse, type NextRequest } from "next/server";

/**
 * El español se sirve en la raíz ("/") y el inglés en "/en".
 * "/" se reescribe internamente a "/es"; "/es" redirige a "/" para no duplicar contenido.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Solo la página: los archivos generados (/es/opengraph-image…) se sirven tal cual.
  if (pathname === "/es" || pathname === "/es/") {
    const url = req.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url, 308);
  }

  if (pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = "/es";
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/es", "/es/"],
};
