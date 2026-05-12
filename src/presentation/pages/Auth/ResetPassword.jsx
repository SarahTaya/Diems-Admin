import AuthCenterTemplate from "../../component/auth/templates/AuthCenterTemplate";
import flag from "../../../image/logo.svg"
import InputFildes from "../../component/auth/shared/inputFildes";
import AuthButton from "../../component/auth/shared/AuthButton";
import mosq from "../../../image/mosq.png"
import { MdLockOutline } from "react-icons/md";
import { useLocation, useNavigate } from "react-router-dom";
import { showErrorToast, showSuccessToast } from "../../../config/toastService";
import { ResetPasswordAdmin } from "../../../domain/auth/AuthService";
import { useState } from "react";
export default function ResetPassword(){
 const [loading, setLoading] = useState(false);
 const [password,setPassword]=useState("");
 const [password_confirmation,setPassword_confirmation]=useState("");
 const navigate = useNavigate();
    const location = useLocation();
  const identifier = location.state?.identifier || "";
  const resetToken = location.state?.resetToken || "";


  async function handleSubmit(e) {
     e.preventDefault();
    setLoading(true);
    try{
        console.log("identifier =>", identifier);
console.log("resetToken =>", resetToken);
console.log("password =>", password);
console.log("password_confirmation =>", password_confirmation);
        const data=await ResetPasswordAdmin({identifier,password,password_confirmation, resetToken,})
showSuccessToast(data?.message);
navigate("/")
    }catch(err){
         console.log("FULL RESET ERROR =>", err);
  

  showErrorToast(
    err.response?.data?.message ||
    
    "Something went wrong"
  );
    }
    finally{
        setLoading(false)
    }
  }
    return(
        <AuthCenterTemplate
        title="Reset Password"
        panelLogo2={flag}
        mosq={mosq}
        subtitle2="Damascuse International Fair-2026. All rightes reseved"
        >
            <form onSubmit={handleSubmit}>
            <InputFildes
            type="password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            label="password"
            placeholder="enter your email"
            icon={<MdLockOutline/>}
            >

            </InputFildes>

             <InputFildes
             value={password_confirmation}
             onChange={(e)=>setPassword_confirmation(e.target.value)}
            label="Confirm password"
            placeholder="enter your email"
             icon={<MdLockOutline/>}
            >

            </InputFildes>

             <AuthButton
             
            type="submit"
                            >Reset</AuthButton>

</form>
        </AuthCenterTemplate>
    )
}