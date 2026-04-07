import Link from "next/link";
import { Sparkles } from "lucide-react";

const Header = () => {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4"
      style={{
        background: "rgba(11,14,20,0.75)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(108,99,255,0.12)",
      }}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 group">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
            boxShadow: "0 0 16px rgba(108,99,255,0.5)",
          }}
        >
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <span
          className="text-lg font-bold gradient-text"
          style={{ fontSize: "1.1rem" }}
        >
          Luminescence AI
        </span>
      </Link>

      {/* Nav links */}
      <nav className="hidden md:flex items-center gap-8">
        {["Features", "How It Works", "Pricing"].map((item) => (
          <Link
            key={item}
            href={`#${item.toLowerCase().replace(/ /g, "-")}`}
            className="text-sm font-medium text-[#8B95A8] hover:text-white transition-colors duration-200"
          >
            {item}
          </Link>
        ))}
      </nav>

      {/* CTA buttons */}
      <div className="flex items-center gap-3">
        <Link href="/projects">
          <button
            className="btn-ghost-neon hidden md:inline-flex items-center px-4 py-2 rounded-lg text-sm"
          >
            Sign In
          </button>
        </Link>
        <Link href="/projects">
          <button
            className="btn-neon flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold"
          >
            <span>Get Started</span>
          </button>
        </Link>
      </div>
    </header>
  );
};

export default Header;
