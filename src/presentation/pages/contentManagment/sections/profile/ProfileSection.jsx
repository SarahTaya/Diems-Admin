import { useEffect, useState } from "react";
import { FiEdit2, FiSave, FiX } from "react-icons/fi";
import ContentState from "../../components/shared/ContentState";
import ProfileFields from "./ProfileFields";
import { dateInputValue, timeInputValue, valueText } from "./profileUtils";

export default function ProfileSection({ profile, loading, error, onRetry, saving, onSave }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);

  useEffect(() => {
    setDraft(profile);
  }, [profile]);

  if (loading) return <ContentState loading message="Loading profile information..." />;
  if (error) return <ContentState message="Profile information could not be loaded." onRetry={onRetry} />;
  if (!profile || !draft) return null;

  function setField(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function setNested(group, field, value) {
    setDraft((current) => ({ ...current, [group]: { ...current[group], [field]: value } }));
  }

  function cancelEditing() {
    setDraft(profile);
    setEditing(false);
  }

  async function saveChanges() {
    const saved = await onSave({
      ...draft,
      name: valueText(draft.name),
      address: valueText(draft.address),
      bio: valueText(draft.bio),
      dates: { start: dateInputValue(draft.dates?.start), end: dateInputValue(draft.dates?.end) },
      working_hours: { open: timeInputValue(draft.working_hours?.open), close: timeInputValue(draft.working_hours?.close) },
    });
    if (saved) setEditing(false);
  }

  return (
    <div className={`profile-content ${editing ? "is-editing" : ""}`}>
      <div className="profile-view-actions">
        {editing ? (
          <>
            <button type="button" className="cancel" onClick={cancelEditing} disabled={saving}><FiX /> Cancel</button>
            <button type="button" onClick={saveChanges} disabled={saving}><FiSave /> {saving ? "Saving..." : "Save Changes"}</button>
          </>
        ) : (
          <button type="button" onClick={() => setEditing(true)}><FiEdit2 /> Edit Profile</button>
        )}
      </div>
      <ProfileFields profile={profile} draft={draft} editing={editing} setField={setField} setNested={setNested} />
    </div>
  );
}
