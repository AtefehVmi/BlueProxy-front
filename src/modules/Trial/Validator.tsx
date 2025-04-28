import React from "react";
import TrialStore from "./TrialStore";
import { validateTrial } from "@/services/Api";

const TrialValidator = async ({
  params,
}: {
  params: { [key: string]: string | string[] | undefined };
}) => {
  let code = params.trial;
  if (Array.isArray(code)) {
    code = code[0];
  }
  let isValid = false;
  if (code) {
    try {
      const data = await validateTrial(code);
      isValid = data?.valid;
    } catch (err) {
      console.error(`Failed to validate trial code`, err);
    }
  }

  console.log(code, isValid);

  return <TrialStore code={code} isValid={isValid} />;
};

export default TrialValidator;
