// import DetailEvent from '../../component/dash/event/DetailsEvent'
// import DashboardSectionLayout from '../../component/dash/templates/RequestSection'
// import '../../styles/event.css'
// export default function EventManagment(){
//     return(
//        <DashboardSectionLayout
//        showContentPanel={false}
//        title="Events Detail"
//        >
//         <div className='content-event'>

// <DetailEvent
// title="gggggggggggggggggggg"
// ></DetailEvent>



// <div className='calnder-event'>

// </div>

//         </div>

//        </DashboardSectionLayout>
//     )
// }


import { useState } from "react";
import DashboardSectionLayout from "../../component/dash/templates/RequestSection";
import DetailEvent from "../../component/dash/event/DetailsEvent";
import EventsCalendar from "../../component/dash/event/EventsCalendar";
import "../../styles/event.css";

export default function EventManagment() {
  const events = [
    {
      id: 1,
      title: "Official Opening Ceremony",
      time: "9:00 AM - 11:00 AM",
      location: "Open Theater - Syria Pavilion - GF3",
      organizer: "Dr. Mohamed Alnaser",
      description:
        "Driving excellence from the heart of Egypt, we are a premier manufacturer of automotive components.",
      documents: ["doc1.pdf", "doc2.pdf"],
      dayIndex: 0,
      startHour: 9,
      endHour: 11,
    },
    {
      id: 2,
      title: "Business Seminar",
      time: "11:00 AM - 1:00 PM",
      location: "Main Hall",
      organizer: "Admin User",
      description: "Seminar about investment and business opportunities.",
      documents: ["doc1.pdf"],
      dayIndex: 1,
      startHour: 11,
      endHour: 13,
    },
    {
      id: 3,
      title: "Products Show",
      time: "2:00 PM - 4:00 PM",
      location: "Hall 3",
      organizer: "Exhibitor Team",
      description: "Product presentation and visitors interaction.",
      documents: [],
      dayIndex: 3,
      startHour: 14,
      endHour: 16,
    },
     {
      id: 4,
      title: "Products Show",
      time: "2:00 PM - 4:00 PM",
      location: "Hall 3",
      organizer: "Exhibitor Team",
      description: "Product presentation and visitors interaction.",
      documents: [],
      dayIndex: 5,
      startHour: 12,
      endHour: 14,
    },
  ];

  const [selectedEvent, setSelectedEvent] = useState(events[0]);

  return (
    <DashboardSectionLayout showContentPanel={false} title="Events Details">
      <div className="content-event">
        <DetailEvent event={selectedEvent} />

        <EventsCalendar
          events={events}
          selectedEventId={selectedEvent.id}
          onSelectEvent={setSelectedEvent}
        />
      </div>
    </DashboardSectionLayout>
  );
}