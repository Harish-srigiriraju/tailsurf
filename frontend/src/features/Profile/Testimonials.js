import { useSelector } from "react-redux"

const TestimonialsCard = ({ content, name }) => {
    return (
        <div className="bg-white rounded-xl md:rounded-2xl px-6 md:px-10 py-6 text-[#544F5A] w-full drop-shadow-xl">
            <h3 className="text-sm md:text-base break-all">{content}</h3>
            <p className="font-bold text-base md:text-lg break-all pt-1.5" >{name}</p>
        </div>
    )
}

const Testimonials = () => {
    const profileData = useSelector((state) => state.homeNew?.profileData || {});
    const { testimonials = [] } = profileData;

    return (
        <div className="flex w-full bg-[#EAE3ED]">
            <div className="w-full max-w-5xl px-5 md:px-16 py-6 md:py-10 flex flex-col mx-auto">
                <span className="text-base md:text-3xl font-medium text-[#3C2D4D] break-all">Testimonials</span>
                <div className="w-full flex flex-col gap-y-5 pt-5">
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
