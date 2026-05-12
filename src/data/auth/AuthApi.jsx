import { httpClient } from "../http/Client";

export async function loginApi({identifier,password}) {
    const res=await httpClient.post("auth/login",{
        identifier,
        password
    })
    return res.data;
}

export async function ForgetPasswordApi({identifier}) {
    const res=await httpClient.post("auth/forgot-password",{
        identifier
    })
    return res;
}

export async function verifyOtpApi({ identifier, otp }) {
  const res = await httpClient.post("auth/verify-otp", {
    identifier,
    otp,
  });
  return res.data;
}

export async function ResetPasswordApi({
  identifier,
  password,
  password_confirmation,
  resetToken,
}) {
  const payload = {
    identifier,
    password,
    password_confirmation,
    resetToken,
    reset_token: resetToken,
  };

  console.log("RESET PAYLOAD =>", payload);

  const res = await httpClient.post("auth/reset-password", payload);
  return res.data;
}
