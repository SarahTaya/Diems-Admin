import '../contentstyle/inputs.css'

export default function ContentInput({
    label,
  value,
  onChange,
  placeholder,
  type = "text",
  width = "100%",
  variant = "filled",
  icon,
  children


}){
    return(
        <div className="content-field" style={{width}}> 
 {label && <label>{label}</label>}

      <div className={`content-input-box ${variant}`}>
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
        ></input>

        {icon && <span className="input-icon">{icon}</span>}
      </div>
        </div>
    )
}