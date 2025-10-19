"use client";

// import {
//   LinkedinShareButton,
//   FacebookShareButton,
//   TwitterShareButton,
// } from "react-share";
import dynamic from "next/dynamic";

const LinkedinShareButton = dynamic(
  () => import("react-share").then((mod) => mod.LinkedinShareButton),
  { ssr: false }
);
const FacebookShareButton = dynamic(
  () => import("react-share").then((mod) => mod.FacebookShareButton),
  { ssr: false }
);
const TwitterShareButton = dynamic(
  () => import("react-share").then((mod) => mod.TwitterShareButton),
  { ssr: false }
);

const shareUrl = typeof window !== "undefined" ? window.location.href : "";

const LinkedShare = ({ children }) => {
  return (
    <div className="flex justify-center items-center p-2">
      <LinkedinShareButton url={shareUrl}>{children}</LinkedinShareButton>
    </div>
  );
};
const TwitterShare = ({ children }) => {
  return (
    <div className="flex justify-center items-center p-2">
      <TwitterShareButton url={shareUrl}>{children}</TwitterShareButton>
    </div>
  );
};
const FacebookShare = ({ children }) => {
  return (
    <div className="flex justify-center items-center p-2">
      <FacebookShareButton url={shareUrl}>{children}</FacebookShareButton>
    </div>
  );
};

export { LinkedShare, TwitterShare, FacebookShare };
