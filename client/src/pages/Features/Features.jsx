import {
  Briefcase,
  ShieldCheck,
  Wallet,
  Users,
  Clock,
  Star,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Features() {
  const navigate = useNavigate();
  const features = [
    {
      icon: Briefcase,
      title: "Post Jobs Easily",
      description:
        "Create a job in minutes with a title, description, budget, deadline, and images.",
    },
    {
      icon: Users,
      title: "Hire Trusted Helpers",
      description:
        "Browse proposals, compare applicants, and choose the right helper for your task.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Workflow",
      description:
        "Every job follows a structured process from proposal to completion for transparency.",
    },
    {
      icon: Wallet,
      title: "Payment Verification",
      description:
        "Upload payment proof and let helpers verify before the job is marked complete.",
    },
    {
      icon: Clock,
      title: "Real-Time Job Tracking",
      description:
        "Track every stage of your job, from Open to In Progress and Completed.",
    },
    {
      icon: Star,
      title: "Ratings & Reviews",
      description:
        "Build trust through genuine ratings and reviews after every completed job.",
    },
  ];

  return (
    <div className="min-h-screen bg-base-canvas">
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-primary to-[#4da3b4] text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl font-bold">Everything You Need</h1>

          <p className="mt-6 max-w-2xl mx-auto text-lg text-white/90 leading-relaxed">
            DoneDash simplifies hiring local helpers with a secure workflow,
            transparent communication, and an easy-to-use platform.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-lg transition"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center">
                  <Icon className="text-brand-primary" size={28} />
                </div>

                <h2 className="mt-6 text-2xl font-bold text-gray-900">
                  {feature.title}
                </h2>

                <p className="mt-3 text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-20 text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            Ready to get started?
          </h2>

          <p className="mt-4 text-gray-600">
            Join DoneDash today and connect with people who need help or are
            ready to help.
          </p>

          <button
            onClick={() => navigate("/signup")}
            className="mt-8 bg-brand-primary text-white px-8 py-4 rounded-2xl font-semibold hover:opacity-90 transition cursor-pointer"
          >
            Get Started
          </button>
        </div>
      </section>
    </div>
  );
}
