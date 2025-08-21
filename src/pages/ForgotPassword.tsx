import { useState } from "react";
import ForgotPasswordForm from "../module/Auth/ForgotPasswordForm";
import VerifyOtpForm from "../module/Auth/VerifyOtpForm";
import ResetPasswordForm from "../module/Auth/ResetPasswordForm";

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");

  return (
    <>
      {step === 1 && (
        <ForgotPasswordForm setStep={setStep} setEmail={setEmail} />
      )}
      {step === 2 && <VerifyOtpForm setStep={setStep} email={email} />}
      {step === 3 && <ResetPasswordForm email={email} />}
    </>
  );
};

export default ForgotPassword;
