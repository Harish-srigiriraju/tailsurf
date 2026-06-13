import { useSelector } from "react-redux"

const TestimonialsCard = ({ content, name }) => {
    return (
        <div className="bg-white rounded-[20px] md:rounded-[50px] px-10 md:px-20 py-10 text-[#544F5A] w-full  drop-shadow-2xl">
            <h3 className="text-base md:text-xl break-all">{content}</h3> 
            <p className="font-bold  text-lg md:text-2xl break-all pt-2" >{name}</p>
        </div>
    )
}

const Testimonials = () => {
    const profileData = useSelector((state) => state.homeNew?.profileData || {});
    const { testimonials = [] } = profileData;
    

  
    return (
        <div className="flex w-full bg-[#EAE3ED]">
            <div className="w-full max-w-[1440px] px-5 md:px-[90px] py-7 md:py-14 flex flex-col mx-auto">
                <span className="text-lg md:text-6xl font-medium  text-[#3C2D4D] break-all">Testimonials</span>
                <div className="w-full flex flex-col gap-y-10 pt-7 ">
                    {
                        testimonials && testimonials.map((item, index) => (
                            <TestimonialsCard
                                key={index}
                                name={item?.customerName}
                                content={item?.testimonial}
                            />
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default Testimonials