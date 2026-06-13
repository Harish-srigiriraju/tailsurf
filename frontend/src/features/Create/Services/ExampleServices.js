import React from "react";

const exampleServices = [
  "Dog Walking- $20/30mins",
  "Pet Sitting - $50/day",
  "Pet Boarding - $65 / night",
  "Drop-in Visits - $25 / visit",
  "Pet Taxi-$30/hour",
];

const ExampleServices = () => {
  return (
    <section className="mt-8">
      <h2 className="mb-2.5 text-[13px] font-medium text-gray-700">
        Example Services:
      </h2>
      <div className="flex flex-wrap gap-2">
        {exampleServices.map((service, index) => (
          <span key={index} className="text-[12px] px-3 py-1.5 rounded-full bg-[#655CBC]/10 text-[#655CBC] border border-[#655CBC]/20">
            {service}
          </span>
        ))}
      </div>
    </section>
  );
};

export default ExampleServices;
