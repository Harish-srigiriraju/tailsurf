export const AuthFeatures = ({featuresList=[]})=>{

  
    return (
      <>
      {featuresList.map((feature,key)=>(
  
        <div className='flex items-center gap-5 mb-2' key={key}>
   <div className="w-10 h-10 rounded-full flex items-center justify-center " style={{ backgroundColor: feature.colorCode[0] }}>
    <feature.icon className="text-2xl h-full" style={{ color: feature.colorCode[1] }} />
  </div>
        <h5 className={`text-[#535C6E]  lg:text-xl font-medium`}>
       {feature.value}
        </h5>
  
      </div>
      ))}
      </>
    )
  }