import { useEffect, useState } from "react"
import { useSelector } from "react-redux"

const DetailCard = ({ content, btnText }) => {
    return (
        <div className="bg-white p-[20px] w-full lg:w-[600px] rounded-[30px] text-[#655CBC] mx-auto flex flex-col drop-shadow-xl mb-3 lg:pl-10 lg:pr-10"> {/* Reduced padding, width, and margin */}
            <div className="flex justify-between items-center mb-3"> {/* Optional: adjust spacing as needed */}
                <span className="text-[18px] md:text-[30px] font-semibold">{content}</span> {/* Smaller font size */}
                <button className="font-semibold border-[2px] md:border-[4px] border-[#655CBC] rounded-[40px] text-[#655CBC] text-[18px] md:text-[30px] py-[8px] px-[16px]">
                    {btnText} {/* Adjusted button sizes and font */}
                </button>
            </div>
        </div>
    )
}


const Detail = () => {
    const [cardList, setCardList] = useState([]);

    const profileData = useSelector((state)=>state.homeNew)



    useEffect(() => {
        setCardList(profileData?.serviceCatalog)
    }, [profileData])
    return (
        <div className="bg-gradient-to-r w-full from-[#e8f0e6] to-[#d4e8cf] flex flex-col gap-[25px] py-[30px] md:py-[100px] px-[40px]"> {/* Reduced gap and padding */}
            {
                cardList && cardList.map((item, index) => (
                    <DetailCard 
                        key={index} 
                        content={item.name} 
                        btnText={ item?.price + " / 30 min"} 
                    />
                ))
            }
        </div>
    )
}

export default Detail