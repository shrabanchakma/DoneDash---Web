import {
  Briefcase,
  FileText,
  UserCheck,
  CheckCircle,
  Wallet,
  Star,
} from "lucide-react";

export default function HowItWorks() {
  const posterSteps = [
    {
      icon: Briefcase,
      title: "Post a Job",
      description:
        "Describe your task, set your budget, deadline, and upload any supporting images.",
    },
    {
      icon: FileText,
      title: "Receive Proposals",
      description:
        "Helpers submit proposals explaining why they're the right fit for your job.",
    },
    {
      icon: UserCheck,
      title: "Choose a Helper",
      description:
        "Review applicants and accept the helper that best matches your requirements.",
    },
    {
      icon: CheckCircle,
      title: "Review Submitted Work",
      description:
        "Inspect the completed work and approve it once you're satisfied.",
    },
    {
      icon: Wallet,
      title: "Submit Payment",
      description: "Upload your payment proof for the helper to verify.",
    },
    {
      icon: Star,
      title: "Leave a Review",
      description:
        "Rate and review your helper to help build a trusted community.",
    },
  ];

  const helperSteps = [
    {
      icon: Briefcase,
      title: "Browse Jobs",
      description:
        "Explore available jobs that match your skills and interests.",
    },
    {
      icon: FileText,
      title: "Submit a Proposal",
      description:
        "Send your proposal explaining how you'll complete the task.",
    },
    {
      icon: UserCheck,
      title: "Get Hired",
      description: "Wait for the poster to accept your proposal.",
    },
    {
      icon: CheckCircle,
      title: "Complete the Work",
      description: "Finish the task and upload your completed work.",
    },
    {
      icon: Wallet,
      title: "Verify Payment",
      description:
        "Review the payment proof submitted by the poster and confirm it.",
    },
    {
      icon: Star,
      title: "Build Your Reputation",
      description:
        "Earn ratings and reviews after successfully completing jobs.",
    },
  ];

  const Timeline = ({ title, steps, color }) => (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
      <h2 className={`text-3xl font-bold ${color}`}>{title}</h2>

      <div className="mt-10 space-y-8">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <div key={step.title} className="flex gap-5">
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center">
                  <Icon className="text-brand-primary" size={26} />
                </div>

                {index !== steps.length - 1 && (
                  <div className="w-1 flex-1 bg-brand-primary/20 rounded-full mt-2" />
                )}
              </div>

              <div className="pb-6">
                <span className="text-sm font-bold text-brand-primary">
                  STEP {index + 1}
                </span>

                <h3 className="text-xl font-bold text-gray-900 mt-1">
                  {step.title}
                </h3>

                <p className="text-gray-600 mt-2 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-base-canvas">
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-primary to-[#4da3b4] text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl font-bold">How DoneDash Works</h1>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-relaxed">
            DoneDash makes it easy for posters to find reliable helpers and for
            helpers to earn by completing tasks through a simple, transparent,
            and secure workflow.
          </p>
        </div>
      </section>

      {/* Timelines */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-10">
          <Timeline
            title="For Posters"
            steps={posterSteps}
            color="text-brand-primary"
          />

          <Timeline
            title="For Helpers"
            steps={helperSteps}
            color="text-emerald-600"
          />
        </div>
      </section>

      {/* Bottom Section */}
      <section className="bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-20 text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            A Complete Workflow
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            From posting a job to submitting payment and exchanging reviews,
            every step is designed to keep both posters and helpers informed,
            organized, and confident throughout the entire process.
          </p>
        </div>
      </section>
    </div>
  );
}
