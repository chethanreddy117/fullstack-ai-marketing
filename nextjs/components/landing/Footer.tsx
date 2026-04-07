import Link from "next/link";
import { Sparkles } from "lucide-react";
import { FaXTwitter, FaYoutube, FaGithub } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer
      className="py-16 px-6"
      style={{
        background: "#0B0E14",
        borderTop: "1px solid rgba(108,99,255,0.12)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
                  boxShadow: "0 0 16px rgba(108,99,255,0.5)",
                }}
              >
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-white font-bold text-base">
                Luminescence AI
              </span>
            </div>
            <p className="text-[#8B95A8] text-sm leading-relaxed">
              AI-powered marketing asset generation. Turn any content into
              social media gold.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[
                { href: "https://x.com/bhancock_ai", icon: FaXTwitter },
                { href: "https://www.youtube.com/@bhancock_ai", icon: FaYoutube },
                { href: "https://github.com", icon: FaGithub },
              ].map(({ href, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 social-icon-btn"
                >
                  <Icon size={15} className="text-[#8B95A8]" />
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">
              Product
            </h4>
            <ul className="space-y-3">
              {["Features", "Pricing", "Templates", "Changelog"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href={item === "Pricing" ? "/pricing" : "#"}
                      className="text-[#8B95A8] text-sm hover:text-white transition-colors duration-200"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-3">
              {["About", "Blog", "Careers", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-[#8B95A8] text-sm hover:text-white transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">
              Legal
            </h4>
            <ul className="space-y-3">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-[#8B95A8] text-sm hover:text-white transition-colors duration-200"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-3 pt-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-[#8B95A8] text-sm">
            © {new Date().getFullYear()} Luminescence AI. All rights reserved.
          </p>
          <p className="text-[#8B95A8] text-sm">
            Built with ❤️ for modern marketers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
