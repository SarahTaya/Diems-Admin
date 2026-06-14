export default function InputTickets({label, id,
  type ="text",
  placeholder,
  value,
  onChange,}){
    return(
        <div className="input-ticket">
           {label &&<label htmlFor={id}>{label}</label>} 

{type ==="textarea" ?(<textarea

 id={id}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
>

</textarea>)

:(
<input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
)
}
           
            
        </div>
    )
}