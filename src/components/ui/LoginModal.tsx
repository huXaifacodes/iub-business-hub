// components/LoginModal.tsx
import { useState } from "react";
import { X, ArrowLeft } from "lucide-react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

interface LoginModalProps {
  onClose: () => void;
  onLogin: () => void;
}

export default function LoginModal({ onClose, onLogin }: LoginModalProps) {
  const [view, setView] = useState<"login" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);

      localStorage.setItem("isAdmin", "true");
      localStorage.setItem("adminEmail", email.trim());

      onLogin();
      onClose();
    } catch {
      setError("Invalid admin credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur">
      <div className="relative w-full max-w-md bg-gray-950 border border-white/10 rounded-3xl p-8">
        <button onClick={onClose} disabled={loading} className="absolute top-4 right-4 text-white/70 hover:text-white">
          <X />
        </button>

        {view === "login" ? (
          <>
            <h2 className="text-3xl font-bold text-white mb-2">Admin Sign In</h2>
            <p className="text-gray-400 mb-6">Authorized access only</p>

            {error && <div className="bg-red-500/10 border border-red-500/30 text-red-300 p-3 rounded-xl mb-4">{error}</div>}

            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="email"
                placeholder="Admin email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl bg-gray-900 text-white border border-gray-700"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl bg-gray-900 text-white border border-gray-700"
              />
              <button type="submit" disabled={loading} className="w-full bg-amber-500 hover:bg-amber-400 text-black font-semibold py-3 rounded-xl">
                {loading ? "Signing in…" : "Sign In"}
              </button>
            </form>

            <button onClick={() => setView("forgot")} className="text-amber-400 mt-4 text-sm">
              Forgot password?
            </button>
          </>
        ) : (
          <>
            <h2 className="text-3xl font-bold text-white mb-6">Reset Password</h2>
            <p className="text-gray-400 mb-6">Password reset is handled manually by administrators.</p>
            <button onClick={() => setView("login")} className="text-amber-400 flex items-center gap-2">
              <ArrowLeft size={16} /> Back to login
            </button>
          </>
        )}
      </div>
    </div>
  );
}
