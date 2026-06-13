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
      <div className="text-xl leading-normal text-gray-400">
        {exampleServices.map((service, index) => (
          <React.Fragment key={index}>
            <span>{service}</span>
            {index < exampleServices.length - 1 && <br />}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default ExampleServices;
