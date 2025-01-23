import React, { useState } from "react";
import VerifyEmail from "./VerifyEmail";
import VerifyCode from "./VerifyCode";
import ResetPassword from "./ResetPassword";
import axiosCustom from "../../../axios";
import Swal from "sweetalert2";

export default function ResetPasswordIndex({ onClose }) {
  const [step, setStep] = useState("verifyEmail"); // Keeps track of the current step
  const [email, setEmail] = useState(""); // State to hold the email
  const [resetToken, setResetToken] = useState(""); // State to hold the reset token
  const [verificationCode, setVerificationCode] = useState("");

  const handleClose = () => {
    setStep("verifyEmail"); // reset the flow
    onClose();
  };

  // Step 1: Handle email submission
  const handleEmailSubmit = async (data) => {
    try {
      const response = await axiosCustom.post("/auth/forgot-password", {
        emelAuditor: data.emelAuditor,
      });

      setEmail(data.emelAuditor); // Store email in state
      setResetToken(response.data.resetToken); // Store reset token in state

      Swal.fire({
        title: "Berjaya",
        text: response.data.message,
        icon: "success",
        confirmButtonText: "Teruskan",
      });

      setStep("verifyCode"); // Move to the next step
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
        emelAuditor: email, // Stored email
        verificationCode: data.verificationCode, // User input
      });

      Swal.fire({
        title: "Berjaya",
        text: response.data.message,
        icon: "success",
        confirmButtonText: "Teruskan",
      });

      // Save the verification code to state
      setVerificationCode(data.verificationCode);

      // Move to the reset password step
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
  const resetPassword = async (data) => {
    try {
      console.log("Payload:", {
        emelAuditor: email,
        verificationCode: data.verificationCode,
        resetToken: resetToken,
        kataLaluanAuditorBaharu: data.kataLaluanAuditor,
      });

      const response = await axiosCustom.post(`/auth/forgot-password-reset`, {
        emelAuditor: email,
        verificationCode: data.verificationCode,
        resetToken: resetToken,
        kataLaluanAuditorBaharu: data.kataLaluanAuditor,
      });

      console.log("Response:", response);

      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title:
            "Kata laluan berjaya diset semula. Log masuk dengan kata laluan baharu",
          text: response.data.success,
        });
        onClose();
      }
    } catch (error) {
      console.error("Error details:", error.response?.data);
      Swal.fire({
        icon: "error",
        title: "Set semula kata laluan gagal",
        text:
          error.response?.data?.error ||
          "Ralat tidak dijangka. Sila cuba semula.",
      });
    }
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
            handleCodeSubmit({ ...data, emelAuditor: email });
          }}
        />
      )}
      {step === "resetPassword" && (
        <ResetPassword
          onClose={handleClose}
          onSubmit={(data) =>
            resetPassword({
              verificationCode, // Use the stored verification code
              kataLaluanAuditor: data.kataLaluanAuditor, // User input
            })
          }
        />
      )}
    </>
  );
}
