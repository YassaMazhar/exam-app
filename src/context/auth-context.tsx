"use client";
import React, { useState } from "react";
import { createContext } from "react";

//  ^ Auth Context and Provider
export const authContext = createContext("");

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // ^ Token state management
  const [token, setToken] = useState<string | null>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("token");
    }
    return null;
  });

  // ^ Logout handler
  function handleLogOut() {
    localStorage.removeItem("token");
    setToken(null);
  }

  // ^ Provide context values
  return (
    <authContext.Provider value={{ token, setToken, handleLogOut }}>
      {children}
    </authContext.Provider>
  );
}
