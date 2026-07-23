import { MessageCircle, Phone, Send, MessagesSquare } from "lucide-react";

const CommunicationCard = ({ whatsapp, telegram, imo }) => {
  const methods = [
    {
      label: "WhatsApp",
      value: whatsapp,
      icon: Phone,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Telegram",
      value: telegram,
      icon: Send,
      color: "bg-sky-50 text-sky-600",
    },
    {
      label: "IMO",
      value: imo,
      icon: MessagesSquare,
      color: "bg-indigo-50 text-indigo-600",
    },
  ].filter((item) => item.value);

  if (methods.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl border border-donedash-50 p-5">
      <div className="flex items-center gap-2 mb-4">
        <MessageCircle className="w-5 h-5 text-donedash-600" />
        <h3 className="font-bold text-gray-900">Communication Methods</h3>
      </div>

      <div className="space-y-3">
        {methods.map((method) => {
          const Icon = method.icon;

          return (
            <div
              key={method.label}
              className="flex items-center gap-3 rounded-xl border border-gray-100 p-3"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${method.color}`}
              >
                <Icon size={18} />
              </div>

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-400">
                  {method.label}
                </p>

                <p className="font-semibold text-gray-800">{method.value}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CommunicationCard;
