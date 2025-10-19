'use client'

import React from "react"

export default function MarqueeCursor({ setMarqueeEl }) {
const cursor = React.useRef(null);

  const positionRef = React.useRef({
    mouseX: 0,
    mouseY: 0,
    destinationX: 0,
    destinationY: 0,
    distanceX: 0,
    distanceY: 0,
    key: -1,
  });

  React.useEffect(() => {
    setMarqueeEl(cursor.current);

    const handleMouseMove = (event) => {
      const { clientX, clientY } = event;
      const mouseX = clientX;
      const mouseY = clientY;

      if (cursor.current) {
        positionRef.current.mouseX = mouseX - cursor.current.clientWidth / 2;
        positionRef.current.mouseY = mouseY - cursor.current.clientHeight / 2;

      cursor.current.classList.remove("cursor-remove");

      // cursor.current.style.opacity = 0;

      rotateCursor(mouseX)
      }
    };

    const rotateCursor = (mouseX) => {
        // Marquee Cursor Rotation
          const windowWidth = window.innerWidth;
          const maxRotation = 8;
          const rotation = ((mouseX / windowWidth) - 0.5) * 2 * maxRotation;

          // Apply the rotation to the cursor
          cursor.current.style.transform = `rotate(${rotation}deg)`;
    }

    const handleMouseOut = () => {
      // cursor.current.style.opacity = 0;
    };

    const handleClick = () => { 
      if (cursor.current) {
        cursor.current.classList.add("cursor-remove");
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseout", handleMouseOut);
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("click", handleClick);
    };
  }, [setMarqueeEl]);

  React.useEffect(() => {
    const followMouse = () => {
      positionRef.current.key = requestAnimationFrame(followMouse);
      const {
        mouseX,
        mouseY,
        destinationX,
        destinationY,
        distanceX,
        distanceY,
      } = positionRef.current;

      if (!destinationX || !destinationY) {
        positionRef.current.destinationX = mouseX;
        positionRef.current.destinationY = mouseY;
      } else {
        positionRef.current.distanceX = mouseX - destinationX * 1.1;
        positionRef.current.distanceY = mouseY - destinationY * 1.1;

        if (
          Math.abs(positionRef.current.distanceX) +
          Math.abs(positionRef.current.distanceY)
        ) {
          positionRef.current.destinationX = mouseX;
          positionRef.current.destinationY = mouseY;
        } else {
          positionRef.current.destinationX += distanceX;
          positionRef.current.destinationY += distanceY;
        }
      }

      if (cursor.current) {
        cursor.current.style.left = destinationX + "px";
        cursor.current.style.top = destinationY + "px";
         // cursor.current.style.transform = `translate3d(${destinationX}px, ${destinationY}px, 0)`;
      }
    };

    followMouse();
  }, []);

  return(
        <div className="marquee_popup-wrapper flex justify-center items-center fixed inset-0 z-[10] md:hidden" ref={cursor}>
            <div className="marquee_popup flex justify-center items-center w-[14rem] h-[4rem] max-w-[240px] max-h-[58px] text-white bg-dark rounded-[46px] shadow-[0_0px_4px_4px_rgba(0,0,0,0.2)] shrink-0 grow-0">
              <span>Yess, I want in! 🤘</span>
            </div>
        </div>
  )
}