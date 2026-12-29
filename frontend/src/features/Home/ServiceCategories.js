const DogWalkingIcon = () => (
  <svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="#43623D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="14" r="4" /><path d="M14 22c-3 1-5 4-5 7v5h4l2-5" /><path d="M22 22c3 1 5 4 5 7v5h-4l-2-5" /><circle cx="34" cy="20" r="3" /><path d="M34 24v4l3 6" /><path d="M34 28l-3 6" /><path d="M22 26h8" />
  </svg>
);

const BoardingIcon = () => (
  <svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="#43623D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 22l18-12 18 12" /><rect x="10" y="22" width="24" height="18" rx="2" /><rect x="18" y="30" width="8" height="10" /><circle cx="38" cy="36" r="4" /><path d="M36 33c-1-1-3-1-4 0" />
  </svg>
);

const DropInIcon = () => (
  <svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="#43623D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 22l18-12 18 12" /><rect x="10" y="22" width="24" height="18" rx="2" /><path d="M20 32h4" /><circle cx="22" cy="28" r="2" /><path d="M38 14v-4h-4" /><path d="M38 10l-8 8" />
  </svg>
);

const HouseSittingIcon = () => (
  <svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="#43623D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 22l18-12 18 12" /><rect x="10" y="22" width="24" height="18" rx="2" /><path d="M20 34a4 4 0 018 0" /><path d="M18 32h-2" /><path d="M28 32h2" /><path d="M34 8a6 6 0 010 8" /><path d="M38 6a10 10 0 010 12" />
  </svg>
);

const DayCareIcon = () => (
  <svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="#43623D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="24" cy="20" r="8" /><path d="M24 8v-2" /><path d="M24 34v-2" /><path d="M12 20h-2" /><path d="M36 20h2" /><path d="M15.5 11.5l-1.5-1.5" /><path d="M32.5 11.5l1.5-1.5" /><path d="M16 36c2 2 5 3 8 3s6-1 8-3" /><circle cx="20" cy="38" r="2" /><circle cx="28" cy="38" r="2" />
  </svg>
);

const TrainingIcon = () => (
  <svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="#43623D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="20" cy="16" r="5" /><path d="M12 36v-4c0-4 3-7 8-7s8 3 8 7v4" /><path d="M32 18l4 4 8-8" />
  </svg>
);

const categories = [
  { name: "Dog Walking", Icon: DogWalkingIcon },
  { name: "Boarding", Icon: BoardingIcon },
  { name: "Drop-In Visits", Icon: DropInIcon },
  { name: "House Sitting", Icon: HouseSittingIcon },
  { name: "Doggy Day Care", Icon: DayCareIcon },
  { name: "Pet Training", Icon: TrainingIcon },
];

export const ServiceCategories = () => {
  return (
    <div className="w-full py-12 lg:py-20 px-6 sm:px-10 bg-white">
      <div className="max-w-[900px] mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
          What services can you offer?
        </h2>
        <p className="text-gray-500 mt-3 text-base max-w-lg mx-auto">
          tailsurf works for every type of pet care professional
        </p>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-6 mt-10">
          {categories.map((cat) => (
            <div key={cat.name} className="flex flex-col items-center gap-2.5">
              <cat.Icon />
              <span className="text-xs font-medium text-gray-700">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
