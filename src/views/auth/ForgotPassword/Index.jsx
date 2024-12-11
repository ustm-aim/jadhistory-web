import React, { useState } from "react";
import VerifyEmail from "./VerifyEmail";
import VerifyCode from "./VerifyCode";
import ResetPassword from "./ResetPassword";
import axiosCustom from "../../../axios";
import Swal from "sweetalert2";

export default function ResetPasswordIndex({ onClose }) {
  const [step, setStep] = useState("verifyEmail"); // Keeps track of the current step
  const [email, setEmail] = useState(""); // State to hold the email

  const handleClose = () => {
    setStep("verifyEmail"); // reset the flow
    onClose();
  }

  // Step 1: Handle email submission
  const handleEmailSubmit = async (data) => {
    try {
      const response = await axiosCustom.post("/auth/forgot-password", {
        emelAuditor: data.emelAuditor,
      });

      // Store email in state after successful submission
      setEmail(data.emelAuditor);

      Swal.fire({
        title: "Berjaya",
        text: response.data.message,
        icon: "success",
        confirmButtonText: "Teruskan",
      });

      // Move to the next step (verify code)
      setStep("verifyCode");
    } catch (error) {
      console.error("Error verifying email:", error.response?.data);
      Swal.fire({
        title: "Gagal",
        text: error.response?.data?.error || "Ralat. Cuba sekali lagi.",
        icon: "error",
      });
    }
  };

  // Step 2: Handle verification code submission
  const handleCodeSubmit = async (data) => {
    try {
      const response = await axiosCustom.post("/auth/verify-reset-code", {
        emelAuditor: data.emelAuditor, // Pass emelAuditor along with verification code
        verificationCode: data.verificationCode,
      });

      Swal.fire({
        title: "Berjaya",
        text: response.data.message,
        icon: "success",
        confirmButtonText: "Teruskan",
      });

      // Move to the next step (reset password)
      setStep("resetPassword"); 
    } catch (error) {
      console.error("Error verifying code:", error.response?.data);
      Swal.fire({
        title: "Gagal",
        text: error.response?.data?.error || "Ralat. Cuba sekali lagi.",
        icon: "error",
      });
    }
  };

  // Step 3: Handle password reset
  const handlePasswordSubmit = (data) => {
    console.log("Password submitted:", data);
    alert("Password reset successfully!");
    setStep(""); // Close all modals or reset the flow
  };

  return (
    <>
      {step === "verifyEmail" && (
        <VerifyEmail onClose={handleClose} onSubmit={handleEmailSubmit} />
      )}
      {step === "verifyCode" && (
        <VerifyCode
          onClose={handleClose}
          onSubmit={(data) => {
            handleCodeSubmit({ ...data, emelAuditor: email }); // Pass email to the verify code function
          }}
        />
      )}
      {step === "resetPassword" && (
        <ResetPassword onClose={handleClose} onSubmit={handlePasswordSubmit} />
      )}
    </>
  );
}
