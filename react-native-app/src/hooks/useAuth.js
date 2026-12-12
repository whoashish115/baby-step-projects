import { useState, useEffect } from "react";
import {
  auth,
  googleProvider
} from "../config/firebase"; // adjust the path

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  confirmPasswordReset,
  signOut,
  onAuthStateChanged,
  signInWithPopup,      // for web or dev use – expo web
  signInWithRedirect,   // optionally
  getIdToken
} from "firebase/auth";

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);  // start with true until we know auth state
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const token = await getIdToken(firebaseUser);
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
          token: token,
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signin = async (email, password) => {
    setLoading(true);
    setError(null);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;
      const token = await getIdToken(firebaseUser);

      setUser({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: firebaseUser.displayName,
        photoURL: firebaseUser.photoURL,
        token: token,
      });

      return { success: true };
    } catch (err) {
      console.error("Signin error:", err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email, password, displayName) => {
    setLoading(true);
    setError(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;
      const token = await getIdToken(firebaseUser);
      setUser({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: displayName, 
        photoURL: firebaseUser.photoURL,
        token,
      });

      return { success: true };
    } catch (err) {
      console.error("Signup error:", err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const signout = async () => {
    setLoading(true);
    setError(null);
    try {
      await signOut(auth);
      setUser(null);
      return { success: true };
    } catch (err) {
      console.error("Sign Out error:", err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const forgotPassword = async (email) => {
    setLoading(true);
    setError(null);

    try {
      await sendPasswordResetEmail(auth, email);
      return { success: true };
    } catch (err) {
      console.error("Forgot password error:", err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (oobCode, newPassword) => {
    // oobCode is the “action code” you get in the email link
    setLoading(true);
    setError(null);

    try {
      await confirmPasswordReset(auth, oobCode, newPassword);
      return { success: true };
    } catch (err) {
      console.error("Reset password error:", err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const signinWithGoogle = async () => {
    setLoading(true);
    setError(null);
    try {
      // Web or Expo Web:
      const result = await signInWithPopup(auth, googleProvider);
      
      // If you are using React Native (non-web), you need expo-auth-session or a custom auth flow
      const firebaseUser = result.user;
      const token = await getIdToken(firebaseUser);

      setUser({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: firebaseUser.displayName,
        photoURL: firebaseUser.photoURL,
        token,
      });

      return { success: true };
    } catch (err) {
      console.error("Google Signin error:", err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const clearAuthError = () => setError(null);

  return {
    user,
    authenticated:user?.uid,
    loading,
    error,
    signin,
    signup,
    signout,
    forgotPassword,
    resetPassword,
    signinWithGoogle,
    clearError: clearAuthError,
  };
};
