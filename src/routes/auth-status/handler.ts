import { HTTPError } from "~/lib/error"
import { state } from "~/lib/state"
import { getDeviceCode } from "~/services/github/get-device-code"

export interface AuthStatusResponse {
  isAuthenticated: boolean
  deviceCode?: string
  userCode?: string
  verificationUri?: string
  expiresIn?: number
  interval?: number
}

export async function getAuthStatus(): Promise<AuthStatusResponse> {
  // Check if we have a valid copilot token
  if (state.copilotToken) {
    return {
      isAuthenticated: true,
    }
  }

  // If not authenticated, get device code for login
  try {
    const deviceCodeResponse = await getDeviceCode()
    return {
      isAuthenticated: false,
      deviceCode: deviceCodeResponse.device_code,
      userCode: deviceCodeResponse.user_code,
      verificationUri: deviceCodeResponse.verification_uri,
      expiresIn: deviceCodeResponse.expires_in,
      interval: deviceCodeResponse.interval,
    }
  } catch (error) {
    if (error instanceof HTTPError) {
      throw error
    }
    throw new HTTPError("Failed to get device code for authentication", error)
  }
}
