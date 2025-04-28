"use client";
import React, { useEffect } from "react";
import Cookies from "js-cookie";

const TrialStore = ({ code, isValid }: { code?: string; isValid: boolean }) => {
  useEffect(() => {
    if (code && isValid) {
      Cookies.set("trial", code, {
        expires: 2,
        domain: ".beyondproxy.io",
      });
    }
  }, [code, isValid]);

  return <></>;
};

export default TrialStore;
