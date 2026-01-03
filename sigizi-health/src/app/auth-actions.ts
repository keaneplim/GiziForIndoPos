"use server";

import { signIn, signOut } from "@/auth";
import { createUser, getUserByEmail, User } from "@/lib/db";
import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { v4 as uuidv4 } from "uuid";

export async function authenticate(prevState: string | undefined, formData: FormData) {
  try {
    await signIn("credentials", formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return "Invalid credentials.";
        default:
          return "Something went wrong.";
      }
    }
    throw error;
  }
}

export async function registerUser(prevState: string | undefined, formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!name || !email || !password) {
    return "Please fill in all fields.";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters.";
  }

  const existingUser = await getUserByEmail(email);
  if (existingUser) {
    return "Email already registered.";
  }

  const passwordHash = await bcrypt.hash(password, 10);
  
  const newUser: User = {
    id: uuidv4(),
    name,
    email,
    passwordHash,
  };

  await createUser(newUser);
  
  // After registration, try to sign in immediately
  try {
    // We can't reuse the formData directly because signIn expects specific fields or objects
    // But signIn('credentials', formData) reads 'email' and 'password' from the FormData
    await signIn("credentials", formData);
  } catch (error) {
    if (error instanceof AuthError) {
      return "Registration successful but failed to login automatically.";
    }
    throw error;
  }
}

export async function handleSignOut() {
  await signOut({ redirectTo: "/login" });
}
