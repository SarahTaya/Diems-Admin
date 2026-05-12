import AuthButton from "../../component/auth/shared/AuthButton";
import InputFildes from "../../component/auth/shared/inputFildes";
import AuthbigTemplate from "../../component/auth/templates/AuthbigTemplate";
import maradImage from "../../../image/o3.webp"
import { FaRegUser } from "react-icons/fa";
import { MdLockOutline } from "react-icons/md";
import fairLogo from "../../../image/logoo.webp";
import logo from "../../../image/logo.svg";
import { useNavigate } from "react-router-dom";
import { LoginAdmin } from "../../../domain/auth/AuthService";
import { showErrorToast, showSuccessToast } from "../../../config/toastService";
import { useState } from "react";
export default function Login() {
const [loading, setLoading] = useState(false);
const [identifier, setIdentifier] = useState("");
const [password,setPassword]=useState("");
    /// //////////الربط//////////////////////////////////////////////////////////////////////////////////////

async function handleSubmit(e) {
    e.preventDefault();
setLoading(true);
try{

const data=await LoginAdmin({identifier,password})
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
                icon={<FaRegUser />}
                

                ></InputFildes>

                <InputFildes
                 value={password}
                onChange={(e)=>setPassword(e.target.value)}
                    label="password"
                    placeholder="* * * * * * * * *"
                 icon={<MdLockOutline />}

                ></InputFildes>

                <h3 className="forgot-password-text"  
                onClick={() => navigate("/forgetpass")}>Forgot Password?</h3>
                <label className="remember">
                    <span>remember me</span>
                    <input type="checkbox" className="remember-checkbox" />

                </label>
                <AuthButton type="submit"
//onClick={() => navigate("/dash")}
                >login</AuthButton>

            </form>
        </AuthbigTemplate>
    )
}