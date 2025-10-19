'use client';

import { Cursor } from "../icons/Logos";
import React from "react";

export default function CustomCursor({ setDomEl }) {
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
    setDomEl(cursor.current);

    const handleMouseMove = (event) => {
      const { clientX, clientY } = event;
      const mouseX = clientX;
      const mouseY = clientY;

      if (cursor.current) {
        positionRef.current.mouseX = mouseX - cursor.current.clientWidth / 2;
        positionRef.current.mouseY = mouseY - cursor.current.clientHeight / 2;

        
          cursor.current.classList.remove("cursor-remove");

          // cursor.current.style.opacity = 1;
      }
    };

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
  }, [setDomEl]);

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

  return (
    <div className="custom__cursor flex justify-center items-center gap-4 fixed inset-0 z-[12]" ref={cursor}>
      <div className="relative">
        <Cursor />
        <span className="inline-block px-[14px] py-0.5 absolute left-[10px] top-[14px] bg-[#31b970] rounded-b-full rounded-tr-full text-white">You</span>
      </div>
    </div>
  );
}
