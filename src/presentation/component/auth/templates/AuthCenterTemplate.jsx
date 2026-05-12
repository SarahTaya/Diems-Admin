import { Children } from "react";
import '../../../styles/Auth.css';
export default function AuthCenterTemplate({ title, panelLogo2, children, subtitle2, mosq }) {
    return (
        <div className="main">
            <div className="forgetPlan"
                style={mosq ? { backgroundImage: `url(${mosq})` } : {}}
            >
               

                <div className="form2">
                     <div className="header">
                    {panelLogo2 && (
                        <img src={panelLogo2} alt="panel logo" className="panel-logo2" />
                    )}

                    {title && <h1 className="authtitles">{title}</h1>}
                    </div>

                     <div className="childs">
                    {children}
                    </div>
                    {subtitle2 && <h4 className="auth-subtitle">{subtitle2}</h4>}
                </div>
            </div>
        </div>
    )
}


