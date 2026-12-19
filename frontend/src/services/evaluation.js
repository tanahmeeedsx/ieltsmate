import { apiRequest } from "./api";

export function evaluateSubmission(token, payload) {
  return apiRequest("/ai/evaluate", {
    method: "POST",
    token,
    body: payload,
  });
}
