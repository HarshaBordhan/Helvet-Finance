"use client";

import { useLottie } from "lottie-react";
import { useEffect, useRef } from "react";

const Loading = () => {
  const loadingRef = useRef(null);

  const style = {
    width: "100%",
  };

  const options = {
    loop: true,
    autoplay: true,
    path: "https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/650218f61156e5ef12c9693c_P8pN0u5Cex.json",
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  const { View } = useLottie(options, style);

  useEffect(() => {
    const finishLoading = () => {
      if (loadingRef.current) {
        loadingRef.current.style.display = "none";
      }
    };

    const timeout = setTimeout(() => {
      finishLoading();
    }, 3000);

    return () => clearTimeout(timeout);
  });

  return (
    <div
      className="flex flex-col justify-center items-center fixed inset-0 z-[1000] bg-brand"
      ref={loadingRef}
    >
      <div className="w-[16%] md:w-[32%] sm:w-[48%] xs:w-[80%]">{View}</div>
    </div>
  );
};

export default Loading;
