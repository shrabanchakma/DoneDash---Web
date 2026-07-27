import { CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Pricing() {
  const navigate = useNavigate();

  const plans = [
    {
      name: "Free",
      price: "৳0",
      description: "Perfect for students and everyday users.",
      popular: true,
      features: [
        "Post unlimited jobs",
        "Browse available jobs",
        "Submit unlimited proposals",
        "Hire helpers",
        "Upload completed work",
        "Payment verification",
        "Ratings & Reviews",
        "Profile dashboard",
      ],
    },
    {
      name: "Premium",
      price: "Coming Soon",
      description: "More powerful tools for frequent users.",
      popular: false,
      features: [
        "Priority job listings",
        "Featured profile",
        "Advanced job analytics",
        "Priority customer support",
        "Exclusive platform features",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-base-canvas">
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-primary to-[#4da3b4] text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl font-bold">Simple Pricing</h1>

          <p className="mt-6 max-w-2xl mx-auto text-lg text-white/90 leading-relaxed">
            DoneDash is currently free to use. As the platform grows, additional
            premium features will be introduced.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid gap-8 md:grid-cols-2">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl border bg-white p-8 shadow-sm transition hover:shadow-lg ${
                plan.popular
                  ? "border-brand-primary ring-2 ring-brand-primary/20"
                  : "border-gray-100"
              }`}
            >
              {plan.popular && (
                <span className="absolute right-6 top-6 rounded-full bg-brand-primary px-4 py-1 text-xs font-bold text-white">
                  Most Popular
                </span>
              )}

              <h2 className="text-3xl font-bold text-gray-900">{plan.name}</h2>

              <p className="mt-2 text-gray-500">{plan.description}</p>

              <div className="mt-8">
                <span className="text-5xl font-bold text-brand-primary">
                  {plan.price}
                </span>
              </div>

              <div className="mt-10 space-y-4">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle2
                      size={20}
                      className="text-green-500 flex-shrink-0"
                    />

                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => navigate("/signup")}
                className={`mt-10 w-full rounded-2xl py-4 font-semibold transition cursor-pointer ${
                  plan.popular
                    ? "bg-brand-primary text-white hover:opacity-90"
                    : "border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>

        {/* Information Section */}
        <div className="mt-20 rounded-3xl bg-white border border-gray-100 p-10 text-center shadow-sm">
          <h2 className="text-3xl font-bold text-gray-900">
            Why is DoneDash Free?
          </h2>

          <p className="mt-5 text-gray-600 max-w-3xl mx-auto leading-relaxed">
            DoneDash is currently under active development as an academic
            project. During this phase, every feature is completely free for all
            users. Premium features shown above are planned for future releases
            and are not yet available.
          </p>
        </div>
      </section>
    </div>
  );
}
