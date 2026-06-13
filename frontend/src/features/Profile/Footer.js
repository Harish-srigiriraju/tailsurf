const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <div className="bg-[#3C2D4D] w-full h-[130px] flex">
            <span className="text-white px-4 text-[12px] text-center md:text-[30px] mx-auto my-auto">
                @ {year} Petreach. All Right Reserved Privacy Policy
            </span>
        </div>
    )
}

export default Footer