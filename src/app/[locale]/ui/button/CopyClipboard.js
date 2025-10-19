"use client";

import React, { useState } from "react";
import { CopyLink } from "../icons/Logos";

export default function CopyClipboard() {
  const [copied, setCopied] = useState(false);

  function copy() {
    const el = document.createElement("input");
    el.value = window.location.href;
    document.body.appendChild(el);
    el.select();
    document.execCommand("copy");
    document.body.removeChild(el);
    setCopied(true);
  }

  return (
    <div className="Clipboard">
      <div onClick={copy}>
        {!copied ? (
          <button className="p-2">
            <span className="w-6 h-6">
              <CopyLink />
            </span>
          </button>
        ) : (
          "Copied!"
        )}
      </div>
    </div>
  );
}
