import classNames from "classnames"

const LinearButton = ({ className, text }) => {
    return (
        <button className={classNames("text-[20px] md:text-[25px] text-white w-full sm:w-[350px] drop-shadow-2xl h-[60px] bg-[#43623D] rounded-[100px] transition-all duration-200 hover:bg-[#375331] hover:scale-[1.02]", className)}>
            { text }
        </button>
    )
}

export default LinearButton