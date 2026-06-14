import '../contentstyle/RightSection.css'
import ContentInput from './ContentInput'
import ContentSelect from './ContentSelect'
import '../contentstyle/leftSection.css'
import HallBtn from '../../../component/dash/halls/HallBtn'
import TripList from './TripList'

export default function RightSectionContent(){

   
    return (


        
        <div className="right-section">
<div className='transport-card' >
<h1>Transport Management</h1>
<div >
    <ContentInput
    label="transport company name"
    width='400px'
    ></ContentInput>
</div>
{/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
<div className="transport-schedule">
    <h2>Transportation schedules</h2>
    <div className="transport-schedule-row">
  <ContentSelect
  label="Start"
  width="140px"
  className="transport-select"
   options={ [{ value: "9:00 Am", label: "9:00 Am" },
                            { value: "10:00 Am", label: "10:00 Am" },
                            { value: "9:00 Am", label: "9:00 Am" },
                            ]}
/>

<ContentSelect
  label="End"
  width="140px"
  className="transport-select"
   options={ [{ value: "9:00 Am", label: "9:00 Am" },
                            { value: "10:00 Am", label: "10:00 Am" },
                            { value: "9:00 Am", label: "9:00 Am" },
                            ]}
/>

<ContentSelect
  label="Frequency"
  width="140px"
  className="transport-select"
   options={ [{ value: "15 M", label: "15 M" },
                            { value: "15 M", label: "15 M" },
                            { value: "15 M", label: "15 M" },
                            ]}
/>
</div>
</div>
{/* ///////////////////////////////////////////////////////////////////////////////////////////////////////// */}
<div className="transport-schedule">
    <h2>Add trip :</h2>
    <div className='transport-schedule-row'>
        <ContentInput
        width='250px'
        label="Destenation"
        value="city center termenal"
        ></ContentInput>

        <ContentSelect
        
label="Platform"
width="140px"
options={[
    {value:"A", label:"A"},
    {value:"B", label:"B"}
]}
        > </ContentSelect>
        <ContentSelect
        label="Add time"
width="140px"
options={ [{ value: "9:00 Am", label: "9:00 Am" },
                            { value: "10:00 Am", label: "10:00 Am" },
                            { value: "9:00 Am", label: "9:00 Am" },
                             { value: "10:00 Am", label: "10:00 Am" },
                            { value: "9:00 Am", label: "9:00 Am" },
                            ]}
        ></ContentSelect>

    </div>
</div>
{/* /////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

<div >
    <HallBtn className='content-btn'>Save</HallBtn>
</div>

{/* /////////////////////////////////////////////////////////////////////////////////////////////////////// */}
<div className="transport-divider">

    
</div>
<TripList></TripList>
</div>

        </div>
    )
}