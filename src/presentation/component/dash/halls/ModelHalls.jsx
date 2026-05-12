
// import HallBtn from "./HallBtn";
// import '../../../styles/halls.css'
// export default function ModelHalls({title,children,onClose}){
//     return(
//         <div className="main-model"  onClick={onClose}>
// <div className="center-model"

// >
   
//     <div className="model-title">

// <h1>{title}</h1>
//   <button
//             type="button"
//             className="close-model-btn"
//             onClick={onClose}
//           >
//             ×
//           </button>
//     </div>

//   <div className="model-body">
//     {children}
//   </div >
//   <div className="model-btn1">
// <HallBtn  className="model-btn">Save</HallBtn>
//   </div>
  

// </div>
//         </div>
//     )
// }

import HallBtn from "./HallBtn";
import "../../../styles/halls.css";

export default function ModelHalls({
  title,
  children,
  onClose,
  onSave,
  saveLabel = "Save",
}) {
  return (
    <div className="main-model" onClick={onClose}>
      <div className="center-model" onClick={(e) => e.stopPropagation()}>
        <div className="model-title">
          <h1>{title}</h1>

          <button
            type="button"
            className="close-model-btn"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="model-body">{children}</div>

        <div className="model-btn1">
          <HallBtn className="model-btn" onClick={onSave}>
            {saveLabel}
          </HallBtn>
        </div>
      </div>
    </div>
  );
}