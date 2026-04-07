import {
  Upload,
  Wand2,
  Layers,
  Megaphone,
  BarChart3,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Upload,
    title: "Multi-Format Upload",
    description:
      "Upload text documents, audio recordings, or video files. Our platform handles any format with seamless processing.",
    color: "#6C63FF",
    glow: "rgba(108,99,255,0.2)",
  },
  {
    icon: Wand2,
    title: "AI Summarization",
    description:
      "Advanced AI automatically analyzes and extracts key points, themes, and brand voice from your content.",
    color: "#00D4FF",
    glow: "rgba(0,212,255,0.2)",
  },
  {
    icon: Layers,
    title: "Custom Prompts",
    description:
      "Configure up to 1,000,000 tailored prompts to fine-tune the AI output to match your exact brand guidelines.",
    color: "#9B59FF",
    glow: "rgba(155,89,255,0.2)",
  },
  {
    icon: Megaphone,
    title: "Multi-Platform Output",
    description:
      "Generate content formatted perfectly for Instagram, Facebook, Twitter, LinkedIn, and more — all at once.",
    color: "#FF6B9D",
    glow: "rgba(255,107,157,0.2)",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description:
      "Track engagement metrics and AI recommendations to continuously optimize your content strategy.",
    color: "#00D4FF",
    glow: "rgba(0,212,255,0.2)",
  },
  {
    icon: Zap,
    title: "Instant Generation",
    description:
      "From upload to ready-to-post assets in seconds. Bulk generate dozens of variations with a single click.",
    color: "#6C63FF",
    glow: "rgba(108,99,255,0.2)",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="py-24 px-6"
      style={{ background: "#0F1219" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="pill-badge mb-4 inline-flex">Features</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Powerful Features for{" "}
            <span className="gradient-text">Modern Marketing</span>
          </h2>
          <p className="text-[#8B95A8] text-lg max-w-2xl mx-auto">
            Everything you need to automate your content workflow and scale
            your marketing output with AI.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="glass-card rounded-2xl p-6 group cursor-default"
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: `linear-gradient(135deg, ${feature.glow}, rgba(255,255,255,0.03))`,
                    border: `1px solid ${feature.glow}`,
                    boxShadow: `0 0 16px ${feature.glow}`,
                  }}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: feature.color }}
                  />
                </div>

                {/* Text */}
                <h3 className="text-white font-semibold text-base mb-2">
                  {feature.title}
                </h3>
                <p className="text-[#8B95A8] text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Bottom accent line */}
                <div
                  className="mt-5 h-px w-0 group-hover:w-full transition-all duration-500 ease-out"
                  style={{
                    background: `linear-gradient(90deg, ${feature.color}, transparent)`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
