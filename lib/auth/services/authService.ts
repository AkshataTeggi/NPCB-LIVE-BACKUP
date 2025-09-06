interface ApiResponse {
  statusCode: number
  status: string
  timestamp: string
  version: {
    appVersion: string
    apiVersion: string
  }
  data: {
    message: string
    accessToken: string
    refreshToken: string
  }
  error: null | any
}

export const authService = {


  validateCredentials: async (username: string, password: string): Promise<any> => {
    const url = `${process.env.API_SERVER}/auth/login`;
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: username, password }),
      })
      console.log(res)
      if (!res.ok) {
        throw new Error("Authentication failed")
      }

      const apiResponse: ApiResponse = await res.json()

      const url_me = `${process.env.API_SERVER}/auth/me`;
      const res_me = await fetch(url_me, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },

      })
      if (apiResponse.status === "success" && apiResponse.data.accessToken) {
        // Decode the JWT to get user information
        const decodedToken = JSON.parse(atob(apiResponse.data.accessToken.split(".")[1]))
        console.log(decodedToken)
        return {
          id: decodedToken.sub,
          name: decodedToken.username,
          username: decodedToken.username,
          role: decodedToken.role,
          accessToken: apiResponse.data.accessToken,
          refreshToken: apiResponse.data.refreshToken,
        }
      }

      return null
    } catch (error) {
      console.error("Authentication error:", error)
      return null
    }
  },
}
