// AuthPage.jsx

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import { auth, db } from "../firebase";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
} from "firebase/auth";

import {
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";

import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  Sun,
  Moon,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Sparkles,
  CheckCircle2,
  KeyRound,
} from "lucide-react";

import "./AuthPage.css";

export default function AuthPage() {
  const navigate = useNavigate();

  // Page mode
  const [accountType, setAccountType] = useState("student");
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);

  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // UI states
  const [showPassword, setShowPassword] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("auth-theme") || "light";
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const isAdmin = accountType === "admin";

  // Theme handling
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("auth-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  const changeAccountType = (type) => {
    setAccountType(type);
    setIsLogin(true);
    setIsForgotPassword(false);
    setPassword("");
    clearMessages();
  };

  const changeAuthMode = (loginMode) => {
    setIsLogin(loginMode);
    setIsForgotPassword(false);
    setPassword("");
    clearMessages();
  };

  // Firebase error messages
  const getFirebaseError = (err) => {
    switch (err.code) {
      case "auth/invalid-email":
        return "Please enter a valid email address.";

      case "auth/user-not-found":
      case "auth/wrong-password":
      case "auth/invalid-credential":
        return "Incorrect email or password.";

      case "auth/email-already-in-use":
        return "This email is already registered. Please login.";

      case "auth/weak-password":
        return "Password should contain at least 6 characters.";

      case "auth/too-many-requests":
        return "Too many attempts. Please try again later.";

      case "auth/network-request-failed":
        return "Network error. Please check your internet connection.";

      case "auth/missing-email":
        return "Please enter your email address.";

      default:
        return err.message?.replace("Firebase: ", "") ||
          "Something went wrong. Please try again.";
    }
  };

  // Main form handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    clearMessages();
    setLoading(true);

    try {
      // FORGOT PASSWORD
      if (isForgotPassword) {
        if (!email.trim()) {
          setError("Please enter your registered email address.");
          return;
        }

        await sendPasswordResetEmail(auth, email.trim());

        setSuccess(
          "Password reset link sent! Please check your email inbox."
        );

        return;
      }

      // STUDENT REGISTRATION
      if (!isAdmin && !isLogin) {
        if (!name.trim()) {
          setError("Please enter your full name.");
          return;
        }

        if (password.length < 6) {
          setError("Password must contain at least 6 characters.");
          return;
        }

        const userCred = await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );

        await setDoc(doc(db, "users", userCred.user.uid), {
          uid: userCred.user.uid,
          name: name.trim(),
          email: email.trim(),
          role: "student",
          createdAt: new Date().toISOString(),
        });

        navigate("/student");
        return;
      }

      // LOGIN
      const userCred = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const userDoc = await getDoc(
        doc(db, "users", userCred.user.uid)
      );

      const role = userDoc.exists()
        ? userDoc.data().role
        : "student";

      // ADMIN LOGIN VERIFICATION
      if (isAdmin) {
        if (role !== "admin") {
          await signOut(auth);

          setError(
            "Access denied. This account does not have administrator permission."
          );

          return;
        }

        navigate("/admin");
        return;
      }

      // STUDENT LOGIN VERIFICATION
      if (role === "admin") {
        await signOut(auth);

        setError(
          "This is an administrator account. Please use Admin Login."
        );

        return;
      }

      navigate("/student");

    } catch (err) {
      setError(getFirebaseError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page" data-theme={theme}>

      {/* LEFT BRANDING PANEL */}

      <section className="auth-visual-panel">

        <div className="visual-background">
          <div className="visual-orb orb-one"></div>
          <div className="visual-orb orb-two"></div>
          <div className="visual-grid"></div>
        </div>

        <Link to="/" className="visual-brand">
          <div className="brand-icon">
            <BookOpen size={25} />
          </div>

          <div>
            <h2>Mam's Tuition Academy</h2>
            <span>LEARN • GROW • SUCCEED</span>
          </div>
        </Link>

        <div className="visual-content">
          <div className="visual-tag">
            <Sparkles size={15} />
            YOUR LEARNING JOURNEY STARTS HERE
          </div>

          <h1>
            Unlock Your
            <br />
            <span>Learning Potential.</span>
          </h1>

          <p>
            A smarter way to learn, connect with your teacher,
            manage your classes and achieve your academic goals.
          </p>

          <div className="visual-features">

            <div className="visual-feature">
              <div className="feature-icon">
                <GraduationCap size={21} />
              </div>

              <div>
                <h4>Personal Learning</h4>
                <p>Focused one-on-one learning sessions.</p>
              </div>
            </div>

            <div className="visual-feature">
              <div className="feature-icon">
                <CheckCircle2 size={21} />
              </div>

              <div>
                <h4>Easy Class Booking</h4>
                <p>Manage your daily one-hour class slots.</p>
              </div>
            </div>

            <div className="visual-feature">
              <div className="feature-icon">
                <BookOpen size={21} />
              </div>

              <div>
                <h4>Study Resources</h4>
                <p>Access your learning materials anytime.</p>
              </div>
            </div>

          </div>
        </div>

        <div className="visual-footer">
          <span>© {new Date().getFullYear()} Mam's Tuition Academy</span>
          <span>Designed for better learning.</span>
        </div>

      </section>

      {/* RIGHT AUTH PANEL */}

      <section className="auth-form-panel">

        <div className="auth-topbar">

          <Link to="/" className="auth-back-link">
            <ArrowLeft size={17} />
            <span>Back to Home</span>
          </Link>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title="Change theme"
          >
            {theme === "light" ? (
              <Moon size={19} />
            ) : (
              <Sun size={19} />
            )}

            <span>
              {theme === "light" ? "Dark mode" : "Light mode"}
            </span>
          </button>

        </div>

        <div className="auth-form-container">

          <div className="mobile-brand">
            <div className="brand-icon">
              <BookOpen size={23} />
            </div>

            <span>Mam's Tuition Academy</span>
          </div>

          <div className="auth-heading">

            <div className="auth-heading-icon">
              {isAdmin ? (
                <ShieldCheck size={25} />
              ) : (
                <GraduationCap size={25} />
              )}
            </div>

            <div className="auth-eyebrow">
              {isAdmin ? "ADMINISTRATION PORTAL" : "STUDENT PORTAL"}
            </div>

            <h2>
              {isForgotPassword
                ? "Reset Password"
                : isAdmin
                ? "Admin Login"
                : isLogin
                ? "Welcome Back!"
                : "Create Your Account"}
            </h2>

            <p>
              {isForgotPassword
                ? "Enter your registered email to receive a reset link."
                : isAdmin
                ? "Sign in with your administrator credentials."
                : isLogin
                ? "Sign in to continue your learning journey."
                : "Join us and start your personalized learning journey."}
            </p>

          </div>

          {/* ACCOUNT TYPE SELECTOR */}

          {!isForgotPassword && (
            <div className="account-selector">

              <button
                type="button"
                className={!isAdmin ? "account-option active" : "account-option"}
                onClick={() => changeAccountType("student")}
              >
                <GraduationCap size={18} />
                Student
              </button>

              <button
                type="button"
                className={isAdmin ? "account-option active" : "account-option"}
                onClick={() => changeAccountType("admin")}
              >
                <ShieldCheck size={18} />
                Admin
              </button>

            </div>
          )}

          {/* ERROR / SUCCESS */}

          {error && (
            <div className="auth-message auth-error">
              {error}
            </div>
          )}

          {success && (
            <div className="auth-message auth-success">
              {success}
            </div>
          )}

          {/* FORM */}

          <form onSubmit={handleSubmit} className="auth-form">

            {/* NAME FIELD */}

            {!isLogin && !isAdmin && !isForgotPassword && (
              <div className="input-group">

                <label>Full Name</label>

                <div className="input-wrapper">
                  <User size={18} />

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

              </div>
            )}

            {/* EMAIL FIELD */}

            <div className="input-group">

              <label>Email Address</label>

              <div className="input-wrapper">
                <Mail size={18} />

                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

            </div>

            {/* PASSWORD FIELD */}

            {!isForgotPassword && (
              <div className="input-group">

                <div className="password-label-row">
                  <label>Password</label>

                  {isLogin && !isAdmin && (
                    <button
                      type="button"
                      className="forgot-link"
                      onClick={() => {
                        setIsForgotPassword(true);
                        clearMessages();
                      }}
                    >
                      Forgot password?
                    </button>
                  )}
                </div>

                <div className="input-wrapper">
                  <Lock size={18} />

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder={
                      isLogin
                        ? "Enter your password"
                        : "Create a password (min. 6 characters)"
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={6}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>
            )}

            {/* SUBMIT BUTTON */}

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={loading}
            >
              {loading ? (
                <span className="loading-content">
                  <span className="loading-spinner"></span>
                  Please wait...
                </span>
              ) : (
                <>
                  {isForgotPassword
                    ? "Send Reset Link"
                    : isAdmin
                    ? "Sign In as Admin"
                    : isLogin
                    ? "Sign In"
                    : "Create Student Account"}
                </>
              )}
            </button>

          </form>

          {/* AUTH MODE SWITCH */}

          {!isForgotPassword && !isAdmin && (
            <div className="auth-switch">

              {isLogin ? (
                <>
                  New to Mam's Academy?
                  <button
                    type="button"
                    onClick={() => changeAuthMode(false)}
                  >
                    Create Account
                  </button>
                </>
              ) : (
                <>
                  Already have an account?
                  <button
                    type="button"
                    onClick={() => changeAuthMode(true)}
                  >
                    Sign In
                  </button>
                </>
              )}

            </div>
          )}

          {/* ADMIN INFORMATION */}

          {isAdmin && !isForgotPassword && (
            <div className="admin-notice">
              <ShieldCheck size={17} />
              <span>
                Restricted access. Only authorized administrators can sign in.
              </span>
            </div>
          )}

          {/* FORGOT PASSWORD BACK */}

          {isForgotPassword && (
            <button
              type="button"
              className="back-to-login"
              onClick={() => {
                setIsForgotPassword(false);
                clearMessages();
              }}
            >
              <ArrowLeft size={16} />
              Back to Login
            </button>
          )}

          <div className="auth-bottom-note">
            <Lock size={13} />
            Your account information is securely handled.
          </div>

        </div>

      </section>

    </div>
  );
}