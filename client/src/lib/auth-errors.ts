export const getAuthErrorMessage = (error: any): string => {
  const messages: Record<string, string> = {
    "auth/invalid-credential": "Incorrect email or password.",
    "auth/invalid-login-credentials": "Incorrect email or password.",
    "auth/user-not-found": "No account found with this email.",
    "auth/wrong-password": "Incorrect email or password.",
    "auth/email-already-in-use": "An account with this email already exists. Try signing in.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
    "auth/network-request-failed": "Network error. Check your connection.",
    "auth/popup-blocked": "The sign-in popup was blocked. Allow popups and try again.",
    "auth/operation-not-allowed": "This sign-in method is not enabled in Firebase.",
    "auth/unauthorized-domain": "This domain is not authorized in Firebase settings.",
  };
  const code: string | undefined = error?.code;
  if (code && messages[code]) return messages[code];
  return error?.message || "Something went wrong. Please try again.";
};