import '../contentstyle/leftSection.css'
import ContentInput from './ContentInput'
import ContentSelect from './ContentSelect'
import ContentTextarea from './ContentTextarea'
import calnder from '../../../../image/calnder.png'
import app from '../../../../image/app-store.png'
import HallBtn from '../../../component/dash/halls/HallBtn'
import { useState } from 'react'
import Comunication from './Comunication'
import CommunicationForm from './CommunicationForm'



export default function LeftSectionContent() {
     const [selectedCommunication, setSelectedCommunication] = useState(null);
     const [communicationValue, setCommunicationValue] = useState("");
  const [value, setValue] = useState("");
const handleSaveCommunication = () => {
  console.log("save communication:", communicationValue);
  setSelectedCommunication(null);
};
  const communicationTypes = {
    facebook: {
      title: "Facebook Link",
      icon: app,
      placeholder: "Paste Facebook link here",
    },
    instagram: {
      title: "Instagram Link",
      icon: app,
      placeholder: "Paste Instagram link here",
    },
    emergency: {
      title: "Emergency Number",
      icon: app,
      placeholder: "Enter emergency number",
    },
  };

    const AboutText =
        "The Damascus International Fair is one of the oldest and most prestigious economic events in the Middle East. Since its establishment in 1954, the fair has served as a gateway connecting local and international companies through exhibitions, cultural activities, trade opportunities, and innovative events. The fair represents Syria’s rich heritage and ambitious future, attracting thousands of visitors and participants every year.";

    function ContentManagement() {
        const [aboutText, setAboutText] = useState(defaultAboutText);
    }

    return (
        <div className="left-section">
            <div className='visitor-app'>
                <div className='content-title'>
                    <h1>Visitor App Managment</h1>
                </div>

                <div>
                    <ContentTextarea
                        label="About fair"
                        value={AboutText}
                        onChange={(e) => (setAboutText(e.target.value))}
                    ></ContentTextarea>
                </div>

                <div className='fair-time'>
                    <ContentSelect
                        label="fair start time"
                        value="9:00 AM"
                        options={[
                            { value: "August-26-2026", label: "August-26-2026" },
                            { value: "August-27-2026", label: "August-26-2026" },
                            { value: "August-28-2026", label: "August-26-2026" },
                        ]}
                        width="250px"
                    >

                    </ContentSelect>
                    <ContentSelect
                        label="fair end time"
                        value="9:00 AM"
                        options={[
                            { value: "August-26-2026", label: "August-26-2026" },
                            { value: "August-27-2026", label: "August-26-2026" },
                            { value: "August-28-2026", label: "August-26-2026" },
                        ]}
                        width="250px"
                    ></ContentSelect>
                    <div >
                        <img src={calnder} alt='ddd' className='calnder-image'></img>
                    </div>

                </div>

                <div className='working-hours'>
                    <ContentInput width='250px' label="Working hours" value="Daily: 9:00 AM - 9:00 PM">

                    </ContentInput>
                    <ContentSelect
                        label="From"
                        options={
                            [{ value: "9:00 Am", label: "9:00 Am" },
                            { value: "10:00 Am", label: "10:00 Am" },
                            { value: "9:00 Am", label: "9:00 Am" },
                            ]
                        }
                    ></ContentSelect>
                    <ContentSelect
                        label="To"
                        options={
                            [{ value: "9:00 pm", label: "9:00 pm" },
                            { value: "10:00 pm", label: "10:00 pm" },
                            { value: "9:00 Am", label: "9:00 Am" },
                            ]
                        }
                    ></ContentSelect>
                </div>
                <div>
                    <HallBtn className='content-btn'>save</HallBtn>
                </div>

            </div>


            <div className='communication'>
                <div className='content-left-icons'>
 <div className='content-title'>
                    <h2 >Communication</h2>
                </div>
                <div className='content-icons'>
                    
<img src={app}  className='content-icon'  onClick={() => setSelectedCommunication(communicationTypes.facebook)}></img>
<img src={app}  className='content-icon'   onClick={() => setSelectedCommunication(communicationTypes.instagram)}></img>
<img src={app}  className='content-icon'   onClick={() => setSelectedCommunication(communicationTypes.emergency)}></img>
<img src={app}  className='content-icon'   onClick={() => setSelectedCommunication(communicationTypes.facebook)}></img>
                    

                </div>
                </div>


                <div className='content-numbers'>
                    <Comunication 
                     
                    icon={app}
                    titleNumber="emergency"
                    number="112"
                    ></Comunication>

                     <Comunication
                    icon={app}
                    titleNumber="emergency"
                    number="112"
                    ></Comunication>

                     <Comunication
                    icon={app}
                    titleNumber="emergency"
                    number="112"
                    ></Comunication>
                </div>
               

            </div>
   {selectedCommunication && (
  <CommunicationForm
    title={selectedCommunication.title}
    icon={selectedCommunication.icon}
    placeholder={selectedCommunication.placeholder}
    value={communicationValue}
    onChange={(e) => setCommunicationValue(e.target.value)}
    onSave={handleSaveCommunication}
    onCancel={() => setSelectedCommunication(null)}
  />
)}

        </div>
    )
}