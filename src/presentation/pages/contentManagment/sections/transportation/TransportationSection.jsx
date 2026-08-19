import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import ContentState from "../../components/shared/ContentState";
import TransportationLineModal from "./TransportationLineModal";
import TransportationTable from "./TransportationTable";

export default function TransportationSection({ content, loading, error, saving, deletingId, onRetry, onCreate, onSave, onDelete }) {
  const [selectedLine, setSelectedLine] = useState(null);
  const [addingLine, setAddingLine] = useState(false);

  if (loading) return <ContentState loading message="Loading transportation lines..." />;
  if (error) return <ContentState message="Transportation information could not be loaded." onRetry={onRetry} />;

  return (
    <div className="transport-content">
      <div className="transport-toolbar">
        <button type="button" onClick={() => setAddingLine(true)}><FiPlus /> Add Line</button>
      </div>

      <TransportationTable content={content} deletingId={deletingId} onEdit={setSelectedLine} onDelete={onDelete} />

      {selectedLine && <TransportationLineModal line={selectedLine} settings={content} saving={saving} onClose={() => setSelectedLine(null)} onSave={onSave} />}
      {addingLine && <TransportationLineModal line={null} settings={content} saving={saving} onClose={() => setAddingLine(false)} onSave={onCreate} />}
    </div>
  );
}
