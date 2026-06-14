import TripCard from "./TripCard";


const trips = [
  {
    id: 1,
    destination: "city center Terminal",
    platforms: ["A", "B", "C2"],
    times: ["11:15 AM", "11:15 AM", "11:15 AM"],
  },
  {
    id: 2,
    destination: "city center Terminal",
    platforms: ["A", "B", "C2"],
    times: ["11:15 AM", "11:15 AM", "11:15 AM"],
  },
];

export default function TripList() {
  return (
    <div className="trip-list">
      {trips.map((trip) => (
        <TripCard
          key={trip.id}
          trip={trip}
          onEdit={() => console.log("edit", trip)}
          onDelete={() => console.log("delete", trip)}
        />
      ))}
    </div>
  );
}