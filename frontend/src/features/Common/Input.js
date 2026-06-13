import classNames from "classnames"

const Input = ({ className, placeholder }) => {
    return (
        <input className={ classNames("text-[20px] md:text-[25px] bg-white w-full drop-shadow-2xl h-[70px]", className) } placeholder={placeholder} />
    )
}

export default Input