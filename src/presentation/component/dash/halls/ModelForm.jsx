
// import "../../../styles/halls.css";
// import { MdOutlineDriveFileRenameOutline } from "react-icons/md";
// export default function ModelForm({ data, setData }) {

//     const handleChange = (field, value) => {
//         setData({
//             ...data,
//             [field]: value,
//         });
//     };

//     return (
//         <div className="model-form">

//             {/* Name */}
//             <div className="field">
//                 <label>Name</label>
//                 <div className="input-with-icon">
//   <MdOutlineDriveFileRenameOutline  className="icc"/>
//                 <input
//                     type="text"
//                     placeholder="Name"
//                     value={data.name || ""}
//                     onChange={(e) => handleChange("name", e.target.value)}
//                 />
//                 </div>
              
//             </div>

//             {/* Space + Floor */}
//             <div className="space-filde">

//                 <div className="field">
//                     <label>Space</label>
//                     <input
//                         type="text"
//                         placeholder="Area"
//                         value={data.area || ""}
//                         onChange={(e) => handleChange("area", e.target.value)}
//                     />
//                 </div>

//                 <div className="field">
//                     <label>Floor</label>
//                     <input
//                         type="text"
//                         placeholder="Floor"
//                         value={data.floor || ""}
//                         onChange={(e) => handleChange("floor", e.target.value)}
//                     />
//                 </div>

//             </div>

//             {/* Description */}
//             <div className="field">
//                 <label>Description</label>
//                 <textarea
//                     placeholder="Description"
//                     value={data.description || ""}
//                     onChange={(e) =>
//                         handleChange("description", e.target.value)
//                     }
//                 />
//             </div>

//         </div>
//     );
// }
// ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// import "../../../styles/halls.css";
// import { MdOutlineDriveFileRenameOutline } from "react-icons/md";
// import { PiResize } from "react-icons/pi";
// import { MdOutlineLayers } from "react-icons/md";
// import { MdOutlineDescription } from "react-icons/md";

// export default function ModelForm({ data, setData }) {
//   const handleChange = (field, value) => {
//     setData({
//       ...data,
//       [field]: value,
//     });
//   };

//   return (
//     <div className="model-form">
//       <div className="field">
//         <label>Name</label>
//         <div className="input-with-icon">
//           <MdOutlineDriveFileRenameOutline className="icc" />
//           <input
//             type="text"
//             placeholder="Name"
//             value={data.name || ""}
//             onChange={(e) => handleChange("name", e.target.value)}
//           />
//         </div>
//       </div>

//       <div className="space-filde">
//         <div className="field">
//           <label>Space</label>
//           <div className="input-with-icon">
//             <PiResize className="icc" />
//             <input
//               type="text"
//               placeholder="Area"
//               value={data.area || ""}
//               onChange={(e) => handleChange("area", e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="field">
//           <label>Floor</label>
//           <div className="input-with-icon">
//             <MdOutlineLayers className="icc" />
//             <input
//               type="text"
//               placeholder="Floor"
//               value={data.floor || ""}
//               onChange={(e) => handleChange("floor", e.target.value)}
//             />
//           </div>
//         </div>
//       </div>

//       <div className="field">
//         <label>Description</label>
//         <div className="input-with-icon textarea-box">
//           <MdOutlineDescription className="icc textarea-icon" />
//           <textarea
//             placeholder="Description"
//             value={data.description || ""}
//             onChange={(e) => handleChange("description", e.target.value)}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

import "../../../styles/halls.css";
import { MdOutlineDriveFileRenameOutline } from "react-icons/md";
import { PiResize } from "react-icons/pi";
import { MdOutlineLayers, MdOutlineDescription } from "react-icons/md";

export default function ModelForm({ data, setData }) {
  const handleChange = (field, value) => {
    setData({
      ...data,
      [field]: value,
    });
  };

  return (
    <div className="model-form">
      <div className="field">
        <label>Name</label>
        <div className="input-with-icon">
          <MdOutlineDriveFileRenameOutline className="icc" />
          <input
            type="text"
            placeholder="Name"
            value={data.name || ""}
            onChange={(e) => handleChange("name", e.target.value)}
          />
        </div>
      </div>

      <div className="space-filde">
        <div className="field">
          <label>Space</label>
          <div className="input-with-icon">
            <PiResize className="icc" />
            <input
              type="text"
              placeholder="Area"
              value={data.area || ""}
              onChange={(e) => handleChange("area", e.target.value)}
            />
          </div>
        </div>

        <div className="field">
          <label>Floor</label>
          <div className="input-with-icon">
            <MdOutlineLayers className="icc" />
            <input
              type="text"
              placeholder="Floor"
              value={data.floor || ""}
              onChange={(e) => handleChange("floor", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="field">
        <label>Description</label>
        <div className="input-with-icon textarea-box">
          <MdOutlineDescription className="icc textarea-icon" />
          <textarea
            placeholder="Description"
            value={data.description || ""}
            onChange={(e) => handleChange("description", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}