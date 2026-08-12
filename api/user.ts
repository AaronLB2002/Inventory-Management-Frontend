import { User } from "../app/(app)/components/types";
import { cookies } from "next/headers";

const HOST_URL = "http://localhost:5000/api";

export async function getProfile(): Promise<User> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(HOST_URL + "/user/me", {
    method: "GET",
    headers: {
      Cookie: `token=${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch profile");
  }

  return data.data;
}
