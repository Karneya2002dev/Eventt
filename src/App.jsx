import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'

import AboutUs from './Components/HomeCom/AboutUs'
import SocialMediaReveal from './Components/SocialMedia'
import OurServices from './Components/HomeCom/OurServices'
import Services from './Components/Services'
import Gallery from './Components/Gallery'
import Contact from './Components/HomeCom/Contact'
import Footer from './Components/Footer'
import Testimonials from './Components/HomeCom/Testimonal'

const App = () => {
  return (
   <>
<Navbar />
<Hero />
<OurServices />

<AboutUs />

{/* <SocialMediaReveal /> */}
<Services />
<Gallery />
<Testimonials />
<Contact />
<Footer />

   </>
  )
}

export default App