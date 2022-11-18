import React from 'react'
import WCheroheader from '../comps/WorldCup/WCheroheader' 
import WCavatarSection1 from '../comps/WorldCup/WCavatarSection1'
import StartForm from '../comps/WorldCup/StartForm';

// Import Swiper dependencies
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
// import required modules
import { EffectCoverflow, Navigation } from "swiper";

function worldcup() {
  return (
    <div>
        <WCheroheader />
        <WCavatarSection1 />
        <StartForm />
    </div>
  )
}

export default worldcup