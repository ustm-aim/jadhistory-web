import React, { useState } from "react";
import VerifyEmail from "./VerifyEmail";
import VerifyCode from "./VerifyCode";
import ResetPassword from "./ResetPassword";

export default function ResetPasswordIndex() {
  const [step, setStep] = useState("verifyEmail"); // Keeps track of the current step

  const handleEmailSubmit = (data) => {
    console.log("Email submitted:", data);

    // Simulate API call success
    setStep("verifyCode"); // Move to Verify Code step
  };

  const handleCodeSubmit = (data) => {
    console.log("Code submitted:", data);

    // Simulate API call success
    setStep("resetPassword"); // Move to Reset Password step
  };

  const handlePasswordSubmit = (data) => {
    console.log("Password submitted:", data);

    // Simulate API call success
    alert("Password reset successfully!");
    setStep(""); // Close all modals or reset the flow
  };

  const handleClose = () => {
    setStep(""); // Close the modal or reset flow
  };

  return (
    <>
      {step === "verifyEmail" && (
        <VerifyEmail onClose={handleClose} onSubmit={handleEmailSubmit} />
      )}
      {step === "verifyCode" && (
        <VerifyCode onClose={handleClose} onSubmit={handleCodeSubmit} />
      )}
      {step === "resetPassword" && (
        <ResetPassword onClose={handleClose} onSubmit={handlePasswordSubmit} />
      )}
    </>
  );
}
