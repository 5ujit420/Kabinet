const API_URL = import.meta.env.VITE_API_URL;

// Handles registration, sign-in, and local token cleanup.
export async function register(creds) {
  try {
    const res = await fetch(`${API_URL}/users/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(creds),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      const message =
        typeof data.detail === "string"
          ? data.detail
          : "Registration failed. Please check your details.";

      return {
        success: false,
        err: message,
      };
    }

    return {
      success: true,
      err: "",
    };
  } catch (networkErr) {
    return {
      success: false,
      err: `Unable to reach the server. Please try again later. ${networkErr}`,
    };
  }
}

export async function login(creds) {
  try {
    // The login endpoint expects URL-encoded credentials.
    const formData = new URLSearchParams();
    formData.append("username", creds.username);
    formData.append("password", creds.password);

    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData,
    });

    if (!res.ok) {
      return {
        success: false,
        err: "Invalid credentials",
      };
    }

    const { access_token } = await res.json();
    localStorage.setItem("token", access_token);

    return {
      success: true,
      err: "",
    };
  } catch (networkErr) {
    return {
      success: false,
      err: `Unable to reach the server. Please try again later. ${networkErr}`,
    };
  }
}

export function logout() {
  localStorage.removeItem("token");
  window.location.href = "/login";
}
