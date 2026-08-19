import { useEffect, useState } from "react";
import { FiEdit2, FiSave, FiX } from "react-icons/fi";
import ContentState from "../../components/shared/ContentState";
import VisitorFields from "./VisitorFields";

export default function VisitorSection({ content, loading, error, saving, onRetry, onSave }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [logoFile, setLogoFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);

  useEffect(() => {
    setTitle(content?.title || "");
  }, [content]);

  function cancelEditing() {
    setTitle(content?.title || "");
    setLogoFile(null);
    setVideoFile(null);
    setEditing(false);
  }

  async function saveChanges() {
    if (await onSave({ title, logoFile, videoFile })) {
      setLogoFile(null);
      setVideoFile(null);
      setEditing(false);
    }
  }

  if (loading) return <ContentState loading message="Loading visitor application content..." />;
  if (error || !content) return <ContentState message="Visitor application content could not be loaded." onRetry={onRetry} />;

  return (
    <div className={`visitor-content ${editing ? "is-editing" : ""}`}>
      <div className="profile-view-actions">
        {editing ? (
          <>
            <button type="button" className="cancel" onClick={cancelEditing} disabled={saving}><FiX /> Cancel</button>
            <button type="button" onClick={saveChanges} disabled={saving || !title.trim()}><FiSave /> {saving ? "Saving..." : "Save Changes"}</button>
          </>
        ) : (
          <button type="button" onClick={() => setEditing(true)}><FiEdit2 /> Edit Content</button>
        )}
      </div>
      <VisitorFields content={content} editing={editing} title={title} onTitleChange={setTitle} logoFile={logoFile} onLogoChange={setLogoFile} videoFile={videoFile} onVideoChange={setVideoFile} />
    </div>
  );
}
