import AuthButton from "../../component/auth/shared/AuthButton";
import InputFildes from "../../component/auth/shared/inputFildes";
import AuthbigTemplate from "../../component/auth/templates/AuthbigTemplate";
import maradImage from "../../../image/o4.png"
import { FaRegUser } from "react-icons/fa";
import { MdLockOpen, MdLockOutline } from "react-icons/md";
import fairLogo from "../../../image/logoo.webp";
import logo from "../../../image/logo.svg";
import { useNavigate } from "react-router-dom";
import { LoginAdmin } from "../../../domain/auth/AuthService";
import { showErrorToast, showSuccessToast } from "../../../config/toastService";
import { useEffect, useState } from "react";
export default function Login() {
const [loading, setLoading] = useState(false);
const [identifier, setIdentifier] = useState("");
const [password,setPassword]=useState("");
const [showPassword, setShowPassword] = useState(false);
const [rememberMe, setRememberMe] = useState(false);

useEffect(() => {
  const rememberedIdentifier = localStorage.getItem("rememberedAdminIdentifier");
  if (rememberedIdentifier) {
    setIdentifier(rememberedIdentifier);
    setRememberMe(true);
  }
}, []);
    /// //////////الربط//////////////////////////////////////////////////////////////////////////////////////

async function handleSubmit(e) {
    e.preventDefault();
setLoading(true);
try{

const data=await LoginAdmin({identifier,password})
if (rememberMe) {
  localStorage.setItem("rememberedAdminIdentifier", identifier);
} else {
  localStorage.removeItem("rememberedAdminIdentifier");
}
showSuccessToast(data?.message)
console.log("data is====>",data);

navigate("/dash");
}catch(err){

  showErrorToast(err.response?.data?.message );
}finally{
    setLoading(false);
}
}


    // /////////الربط////////////////////////////////////////////////////////////////////////////////////////////
    const navigate=useNavigate();
    return (
        <AuthbigTemplate
            title="logIn"
            subtitle="Damascuse International Fair-2026. All rightes reseved"
           imageSrc={maradImage}
      imageTitle="Damascus International Fair - 63"
      imageSubtitle="Admin Dashboard"
      panelLogo={fairLogo}
      logo={logo}
        >
            <form onSubmit={handleSubmit}>
                <InputFildes
                 value={identifier}
                onChange={(e)=>setIdentifier(e.target.value)}
               
                    label="User Name"
                    placeholder="enter your name"
                autoComplete="username"
                icon={<FaRegUser />}
                

                ></InputFildes>

                <InputFildes
                 value={password}
                onChange={(e)=>setPassword(e.target.value)}
                    label="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="* * * * * * * * *"
                 autoComplete="current-password"
                 icon={showPassword ? <MdLockOpen /> : <MdLockOutline />}
                 onIconClick={() => setShowPassword((visible) => !visible)}
                 iconLabel={showPassword ? "Hide password" : "Show password"}

                ></InputFildes>

                <h3 className="forgot-password-text"  
                onClick={() => navigate("/forgetpass")}>Forgot Password?</h3>
                <label className="remember">
                    <span>remember me</span>
                    <input
                      type="checkbox"
                      className="remember-checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />

                </label>
                <AuthButton type="submit"
                className="login-submit-btn"
                disabled={loading}
//onClick={() => navigate("/dash")}
                >{loading ? "Logging in..." : "login"}</AuthButton>

            </form>
        </AuthbigTemplate>
    )
}
