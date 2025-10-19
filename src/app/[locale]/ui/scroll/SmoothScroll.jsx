'use client'

import { ReactLenis, useLenis } from "@studio-freight/react-lenis";

function SmoothScroll({children}) {
  const lenis = useLenis(({ scroll }) => {
    // called every scroll
  })

  return (
    <ReactLenis root 
    options={
     {
       lerp: 0.2,
       wheelMultiplier: 0.8,
       infinite: false,
       gestureOrientation: "vertical",
       normalizeWheel: false,
       smoothTouch: false,
     }
    }>
      { children}
    </ReactLenis>
  )
}

export default SmoothScroll;