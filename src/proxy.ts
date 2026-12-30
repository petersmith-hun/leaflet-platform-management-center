/**
 * Unconditionally marks all endpoint protected.
 */
export { withAuth as proxy } from "next-auth/middleware"

export const config = {
  matcher: [
    "/((?!api\/actuator\/info).*)"
  ]
}
