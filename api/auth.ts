import { SignUpForm } from "../app/signup/types";
import { SignInForm } from "../app/signin/types";

const HOST_URL = "http://localhost:5000";

export async function signUp(data: SignUpForm) {
  return fetch(HOST_URL + "/api/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });
}

export async function signIn(data: SignInForm) {
  return fetch(HOST_URL + "/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });
}
