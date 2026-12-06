
import { apiRequest } from "./api";

// Register a new user
export function registerUser(userData) {
  return apiRequest("/auth/register", {
    method: "POST",
    body: userData,
  });
}

// Login
export async function loginUser(credentials) {
  const data = await apiRequest("/auth/login", {
    method: "POST",
    body: credentials,
  });

  return data;
}

// Get logged-in user's profile
export function getCurrentUser(token) {
  return apiRequest("/auth/me", {
    token,
  });
}

// Update user profile
export function updateProfile(token, userData) {
  return apiRequest("/auth/me", {
    method: "PATCH",
    token,
    body: userData,
  });
}

// Change password
export function changePassword(token, passwordData) {
  return apiRequest("/auth/change-password", {
    method: "PATCH",
    token,
    body: passwordData,
  });
}

// Forgot password
export function forgotPassword(email) {
  return apiRequest("/auth/forgot-password", {
    method: "POST",
    body: { email },
  });
}

// Reset password
export function resetPassword(token, newPassword) {
  return apiRequest("/auth/reset-password", {
    method: "POST",
    body: {
      token,
      new_password: newPassword,
    },
  });
}

