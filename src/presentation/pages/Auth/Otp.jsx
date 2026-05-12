import AuthCenterTemplate from "../../component/auth/templates/AuthCenterTemplate";
import flag from "../../../image/logo.svg";
import AuthButton from "../../component/auth/shared/AuthButton";
import mosq from "../../../image/mosq.png";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import OtpInputs from "../../component/auth/templates/OtpInputs";
import { verifyOtpService } from "../../../domain/auth/AuthService";
import { showErrorToast, showSuccessToast } from "../../../config/toastService";

export default function Otp() {
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState(Array(6).fill(""));

  const navigate = useNavigate();
  const location = useLocation();
  const identifier = location.state?.identifier || "";

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const otpCode = otp.join("");

      const data = await verifyOtpService({
        otp: otpCode,
        identifier,
      });

      console.log("VERIFY OTP RESPONSE =>", data);

      const resetToken =
        data?.data?.reset_token ||
        data?.data?.resetToken ||
        "";

      console.log("resetToken =>", resetToken);

      showSuccessToast(data?.message || "OTP verified successfully");

      navigate("/resetpass", {
        state: { identifier, resetToken },
      });
    } catch (err) {
      console.log("OTP ERROR =>", err);
      showErrorToast(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCenterTemplate
      title="OTP Code"
      panelLogo2={flag}
      mosq={mosq}
      subtitle2="Damascuse International Fair-2026. All rightes reseved"
    >
      <form onSubmit={handleSubmit}>
        <OtpInputs value={otp} onChange={setOtp} />

        <AuthButton type="submit">
          {loading ? "Loading..." : "Next"}
        </AuthButton>
      </form>
    </AuthCenterTemplate>
  );
}