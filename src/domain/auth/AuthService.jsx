import Cookies from "universal-cookie";
import { ForgetPasswordApi, loginApi, ResetPasswordApi, verifyOtpApi } from "../../data/auth/AuthApi";
const cookies = new Cookies();
export async function LoginAdmin({ identifier, password }) {
    const data = await loginApi({ identifier, password });

    const innerUser = data?.data;
    const token = innerUser?.token;

    if (!token) throw new Error("Token not found in response");

    cookies.set("token", token);

    return data;

}
//////////////////////////// forgetpass
export async function ForgetPasswordAdmin({identifier}) {
    const data= await ForgetPasswordApi({identifier})
    console.log("OTP from API (domain) =>", data?.otp);
    return data;
}

export async function verifyOtpService({ identifier, otp }) {
    const data = await verifyOtpApi({
        identifier,
        otp,
    })

    console.log("Verify OTP response =>", data);
    return data; 

}

export async function ResetPasswordAdmin({ identifier, password,password_confirmation ,resetToken}) {
    const data = await ResetPasswordApi({
        identifier,
        password,
        password_confirmation,
        resetToken,
    })

   
    return data; 

}
 