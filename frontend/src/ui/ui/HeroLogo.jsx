import img from  '../../assets/tail.svg'


export const HeroLogo = ()=>{
    return (
      <div className="w-max flex items-center gap-2 lg:p-2 rounded-xl">
        <div className="bg-[#655CBC] rounded-full p-2 flex items-center justify-center">
          <img src={img} alt="Icon" className="w-10 h-10 object-contain" />
        </div>
        <span className="pl-1 font-semibold text-[14px] text-[#655CBC] league-spartan ">Tailsurf</span>
      </div>
    )
}


