import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import API from "@/lib/axios-client";

const sendTokenToBackend = async (idToken: string) =>
  (await API.post("/auth/firebase", { idToken })).data;

export const loginWithGoogle = async () => {
  const result = await signInWithPopup(auth, googleProvider);
  return sendTokenToBackend(await result.user.getIdToken());
};

export const loginWithEmail = async (email: string, password: string) => {
  const result = await signInWithEmailAndPassword(auth, email, password);
  return sendTokenToBackend(await result.user.getIdToken());
};

export const registerWithEmail = async (name: string, email: string, password: string) => {
  const result = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(result.user, { displayName: name });
  return sendTokenToBackend(await result.user.getIdToken(true));
};