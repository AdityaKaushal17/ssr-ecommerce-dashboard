import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import connectDB from "./mongodb";
import Admin from "@/models/Admin";
import bcrypt from "bcryptjs";

export interface SessionData {
  adminId: string;
  email: string;
  name: string;
}

const SESSION_COOKIE_NAME = "admin_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export async function createSession(adminId: string, email: string, name: string) {
  const cookieStore = await cookies();
  const sessionData: SessionData = { adminId, email, name };
  
  cookieStore.set(SESSION_COOKIE_NAME, JSON.stringify(sessionData), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_MAX_AGE,
    path: "/",
  });
}

export async function getSession(): Promise<SessionData | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);
  
  if (!sessionCookie?.value) {
    return null;
  }

  try {
    return JSON.parse(sessionCookie.value) as SessionData;
  } catch {
    return null;
  }
}

export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function requireAuth() {
  const session = await getSession();
  
  if (!session) {
    redirect("/login");
  }

  return session;
}

export async function login(email: string, password: string) {
  await connectDB();

  const admin = await Admin.findOne({ email: email.toLowerCase() });
  
  if (!admin) {
    throw new Error("Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(password, admin.password);
  
  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  return {
    id: admin._id.toString(),
    email: admin.email,
    name: admin.name,
  };
}
