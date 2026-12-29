import React from 'react'
import { Create } from '../features/Home/Create'
import { SampleProfile } from '../features/Home/SampleProfile'
import { ShareAnywhere } from '../features/Home/ShareAnywhere'
import { SetupInMinutes } from '../features/Home/SetupInMinutes'
import { Earn } from '../features/Home/Earn'
// import { Service } from '../features/Home/Service' // Re-enable when we have real pet sitters
import { Free } from '../features/Home/Free'
import { Other } from '../features/Home/Other'
import { Started } from '../features/Home/Started'
import { ServiceCategories } from '../features/Home/ServiceCategories'
import Footer from '../features/Home/Footer'

const HomeLanding = () => {
  return (
  <main>
            <Create />
            <ServiceCategories />
            <SampleProfile />
            <ShareAnywhere />
            <Earn />
            <SetupInMinutes />
            {/* <Service /> — Re-enable when we have real pet sitters */}
            <Free />
            <Other />
            <Started />
            <Footer />
  </main>
  )
}

export default HomeLanding