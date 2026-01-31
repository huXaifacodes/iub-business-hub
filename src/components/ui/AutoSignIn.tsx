import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

interface AutoSignInProps {
  onSignedIn: (name: string) => void;
}

const AutoSignIn: React.FC<AutoSignInProps> = ({ onSignedIn }) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    setOpen(true); // ask every refresh
  }, []);

  const handleSubmit = () => {
    if (!name.trim()) return;

    onSignedIn(name.trim());
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-[#0b0f1a] p-8 rounded-3xl shadow-strong border border-gold/30 w-[90%] max-w-md">
        <h2 className="text-3xl font-bold text-gold mb-4 text-center">Welcome!</h2>
        <p className="text-sm text-primary-foreground/70 mb-6 text-center">
          Please enter your name to join IUB Business Hub
        </p>

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          autoFocus
          className="w-full mt-4 px-4 py-3 rounded-xl bg-black/40 text-white outline-none"
        />

        <Button
          onClick={handleSubmit}
          className="w-full mt-4 bg-gold-gradient text-navy-dark"
        >
          Continue
        </Button>

        <button
          onClick={() => setOpen(false)}
          className="block mx-auto mt-4 text-xs text-primary-foreground/50 hover:text-gold"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
};

export default AutoSignIn;
