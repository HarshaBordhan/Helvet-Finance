"use client";

import { useState, useEffect } from "react";
import SectionOne from "./ui/home/SectionOne";
import SectionTwo from "./ui/home/SectionTwo";
import SectionThree from "./ui/home/SectionThree";
import SectionFour from "./ui/home/SectionFour";
import SectionFive from "./ui/home/SectionFive";
import SectionSix from "./ui/home/SectionSix";
import SectionSeven from "./ui/home/SectionSeven";
import SectionEightAl from "./ui/home/SectionEightAl";
import SectionNine from "./ui/home/SectionNine";
import SectionTen from "./ui/home/SectionTen";
import SectionEleven from "./ui/home/SectionEleven";
import SectionTwelve from "./ui/home/SectionTwelve";
import SectionThirteen from "./ui/home/SectionThirteen";
import SectionFourteen from "./ui/home/SectionFourteen";
import CustomCursor from "./ui/cursor/CustomCursor";
import Loading from "./ui/loading/Loading";
import Line from "./ui/layout/Line";
import { BaseLayout } from "./ui/layout/BaseLayout";
// import { InfoDialouge } from "./ui/info_modal/InfoDialouge";

export default function Home() {
  const [domEl, setDomEl] = useState(null);
  // const [isDialogOpen, setIsDialogOpen] = useState(false); 

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setIsDialogOpen(true); 
  //   }, 5000); 

  //   return () => clearTimeout(timer);
  // }, []);

  return (
    <BaseLayout>
      <Loading />
      {/* <InfoDialouge isDialogOpen={isDialogOpen} setIsDialogOpen={setIsDialogOpen} /> */}
      <CustomCursor setDomEl={setDomEl} />
      <SectionOne domEl={domEl} />
      <SectionTwo />
      <SectionThree />
      <SectionFour />
      <SectionFive />
      <Line />
      <SectionSix />
      <SectionSeven />
      <SectionEightAl />
      <SectionNine />
      <SectionTen domEl={domEl} />
      <SectionEleven />
      <SectionTwelve />
      <SectionThirteen />
      <SectionFourteen />
    </BaseLayout>
  );
}
