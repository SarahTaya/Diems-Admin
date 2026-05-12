import '../../../styles/Auth.css';

export default function AuthbigTemplate({
  title,
  subtitle,
  children,
  imageSrc,
  imageAlt = "auth image",
  imageTitle,
  imageSubtitle,
  panelLogo,
  mainClassName = "",
  logo
}) {
  return (
    <div className={`main ${mainClassName}`}>
      <div className="secondMain">
        <div className="form1">
          <div className='login-header'>
            {logo&&(<img src={logo} alt=" logo1" className="logo1"/>)}
            {title && <h1 className='authtitles'>{title}</h1>}
            </div>
          
          {children}
          {subtitle && <h4 className="auth-subtitle">{subtitle}</h4>}
        </div>

        <div className="picture">
          <div className="picture-header">
            {panelLogo && (
              <img src={panelLogo} alt="panel logo" className="panel-logo" />
            )}

            <div className="picture-text">
              {imageTitle && <h3 className="picture-title">{imageTitle}</h3>}
              {imageSubtitle && (
                <h4 className="picture-subtitle">{imageSubtitle}</h4>
              )}
            </div>
          </div>

          <div className="image-wrapper">
            <img src={imageSrc} alt={imageAlt} className="logo" />
          </div>
        </div>
      </div>
    </div>
  );
}