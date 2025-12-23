import { useState } from "react";

export default function LinkForm({ onAddLink }) {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !url.trim()) return;

    onAddLink({ name: name.trim(), url: url.trim() });

    setName("");
    setUrl("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: 12 }}>
        <label>
          Link Name
          <input
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Google"
          />
        </label>
      </div>

      <div style={{ marginBottom: 12 }}>
        <label>
          Link URL
          <input
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="e.g., https://google.com"
          />
        </label>
      </div>

      <button type="submit" style={{ padding: "10px 14px", cursor: "pointer" }}>
        Add Link
      </button>
    </form>
  );
}