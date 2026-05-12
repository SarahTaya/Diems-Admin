import AuthCenterTemplate from "../../component/auth/templates/AuthCenterTemplate";
import flag from "../../../image/logo.svg"
import InputFildes from "../../component/auth/shared/inputFildes";
import AuthButton from "../../component/auth/shared/AuthButton";
import mosq from "../../../image/mosq.png"
import { useNavigate } from "react-router-dom";
import { MdOutlineEmail } from "react-icons/md";
import { ForgetPasswordAdmin } from "../../../domain/auth/AuthService";
import { showErrorToast, showSuccessToast } from "../../../config/toastService";
import { useState } from "react";
export default function ForgetPassword() {
const [loading, setLoading] = useState(false);
const [identifier, setIdentifier] = useState("");
    /////////////////////الربط///////////////////////////
    async function handleSubmit(e) {
          e.preventDefault();
setLoading(true);
try{
    console.log("ddddddddddddd",identifier)
const data=await ForgetPasswordAdmin({identifier});
showSuccessToast(data?.message );
navigate("/otp",{
    state:{identifier}
});
}catch(err){
showErrorToast(err.response?.data?.message)
}finally{
setLoading(false)
}
    }
    ////////////////////الربط/////////////////////////////
    const navigate = useNavigate();
    return (
        <AuthCenterTemplate
            title="ForgetPassword"
            panelLogo2={flag}
            mosq={mosq}
            subtitle2="Damascuse International Fair-2026. All rightes reseved"
        >
            <form onSubmit={handleSubmit}>
                <InputFildes
                value={identifier}
                onChange={(e)=>setIdentifier(e.target.value)}
                    label="email"
                    placeholder="enter your email"
                    icon={<MdOutlineEmail />}
                >

                </InputFildes>

                <AuthButton
                   type="submit"
 
                >
                {loading ? "sending..." : "send code"}
                </AuthButton>

            </form>
        </AuthCenterTemplate>
    )
}