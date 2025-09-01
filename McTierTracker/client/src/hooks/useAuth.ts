import { useState, useEffect } from "react";

export function useAuth() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // Check admin login status from localStorage
  useEffect(() => {
    const adminStatus = localStorage.getItem("isAdminLoggedIn");
    setIsAdminLoggedIn(adminStatus === "true");
    setIsLoading(false);
  }, []);

  return {
    user: isAdminLoggedIn ? { admin: true } : null,
    isLoading,
    isAuthenticated: isAdminLoggedIn,
    isAdmin: isAdminLoggedIn,
  };
}
