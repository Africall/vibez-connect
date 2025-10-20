export const HowItWorksSection = () => {
  const steps = [
    {
      number: "1",
      title: "Sign Up for Your Building",
      description: "Create your account and register your apartment. Each building has its own exclusive Mtaalopp marketplace."
    },
    {
      number: "2",
      title: "Shop Your Community",
      description: "Browse vendors inside your building and nearby businesses that serve your apartment complex. Everything is relevant."
    },
    {
      number: "3",
      title: "Get It in 5-15 Minutes",
      description: "Because we're truly hyperlocal. Your order comes from your building or within 500m. No long-distance deliveries."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
          One Building. One Community. One Marketplace.
        </h2>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
          Not city-wide chaos. Not neighborhood confusion. Just YOUR apartment's marketplace.
        </p>

        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-emerald-600">{step.number}</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
