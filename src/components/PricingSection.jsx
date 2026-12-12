import { useState } from "react";
import { FaCheck } from "react-icons/fa6";

const plans = [
  {
    name: "Starter",
    pricePerClass: 12,
    description: "Perfect for building a steady practice.",
    features: ["Group classes", "Beginner-friendly flows", "Online class library"],
    highlighted: false,
  },
  {
    name: "Premium",
    pricePerClass: 18,
    description: "For deeper, more personal guidance.",
    features: [
      "Everything in Starter",
      "Monthly 1-on-1 session",
      "Personal progress plan",
      "Meditation workshops",
    ],
    highlighted: true,
  },
];

// More classes per month = lower price per class
const getDiscount = (classes) => {
  if (classes >= 20) return 0.2;
  if (classes >= 12) return 0.1;
  return 0;
};

function PricingSection() {
  const [classCount, setClassCount] = useState(8);
  const discount = getDiscount(classCount);

  return (
    <section id="pricing" name="pricing" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Pricing</h2>
          <p className="text-gray-600">
            Choose how many classes you want each month. The more you practice, the more you save.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {plans.map((plan) => {
            const price = Math.round(plan.pricePerClass * classCount * (1 - discount));
            return (
              <div
                key={plan.name}
                className={`p-8 rounded-2xl shadow-lg ${
                  plan.highlighted
                    ? "bg-[#FF862F] text-white shadow-orange-200"
                    : "bg-white"
                }`}
              >
                <h3
                  className={`text-xl mb-2 ${
                    plan.highlighted ? "text-orange-50" : "text-gray-600"
                  }`}
                >
                  {plan.name}
                </h3>
                <p className={`mb-6 text-sm ${plan.highlighted ? "text-orange-100" : "text-gray-500"}`}>
                  {plan.description}
                </p>
                <p className="text-4xl font-bold mb-6">
                  ${price}
                  <span className="text-base font-normal">/mo</span>
                </p>
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <FaCheck
                        className={`size-4 shrink-0 ${
                          plan.highlighted ? "text-white" : "text-[#FF862F]"
                        }`}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div>
          <p className="text-center mb-4 text-gray-600">
            <span className="font-semibold text-gray-900">{classCount}</span> classes per month
            {discount > 0 && (
              <span className="ml-2 text-green-600 font-medium">
                ({discount * 100}% off)
              </span>
            )}
          </p>
          <div className="max-w-xl mx-auto">
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm text-gray-600">4</span>
              <input
                type="range"
                min={4}
                max={30}
                value={classCount}
                aria-label="Classes per month"
                onChange={(e) => setClassCount(parseInt(e.target.value, 10))}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#FF862F]"
              />
              <span className="text-xs sm:text-sm text-gray-600">30</span>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-xl text-gray-600 mb-4">Ready to get started?</p>
            <button className="bg-[#FF862F] text-white text-lg rounded-lg py-3 px-6 hover:bg-orange-500 transition-colors cursor-pointer">
              Get started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PricingSection;
