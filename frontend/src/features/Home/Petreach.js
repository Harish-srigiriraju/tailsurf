export const Petreach = () => {
  return (
    <div className="relative overflow-hidden py-24 lg:py-32" style={{ background: 'linear-gradient(135deg, #eef5ed 0%, #e8f0e7 50%, #f0f5ef 100%)' }}>
      {/* Decorative circles */}
      <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-green-300/20 blur-2xl" />
      <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-blue-300/20 blur-2xl" />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <div className="flex items-center gap-3 mb-6">
          <img src='./images/home/dog2.png' alt="dog" className="w-12 lg:w-16" />
          <span className="text-[#43623D] font-bold text-3xl lg:text-5xl poppins tracking-tight">Tailsurf</span>
        </div>
        <h2 className="font-bold text-[#1A1A1A] text-2xl lg:text-5xl leading-tight max-w-2xl tracking-tight">
          Built for Pet Sitters,<br />by Pet Lovers
        </h2>
        <p className="mt-4 text-gray-500 text-base lg:text-lg max-w-md">
          Everything you need to run and grow your pet sitting business, beautifully simple.
        </p>
      </div>
    </div>
  )
}
