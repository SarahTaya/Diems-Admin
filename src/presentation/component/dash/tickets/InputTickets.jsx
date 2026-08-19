export default function InputTickets({label, id,
  type ="text",
  placeholder,
  value,
  onChange,
  readOnly = false,
  className = "",
}){
    return(
        <div className={`input-ticket ${className}`}>
           {label &&<label htmlFor={id}>{label}</label>} 

{type ==="textarea" ?(<textarea

 id={id}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          readOnly={readOnly}
>

</textarea>)

:(
<input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          readOnly={readOnly}
        />
)
}
           
            
        </div>
    )
}
