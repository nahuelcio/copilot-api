import { Hono } from "hono"

import { getAuthStatus } from "./handler"

export const authStatusRoute = new Hono()

authStatusRoute.get("/", async (c) => {
  try {
    const authStatus = await getAuthStatus()
    return c.json(authStatus)
  } catch (error) {
    console.error("Error fetching auth status:", error)
    return c.json(
      { error: "Failed to fetch auth status", isAuthenticated: false },
      500,
    )
  }
})
