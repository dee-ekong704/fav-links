import { useState } from "react";
import LinkForm from "./LinkForm";
import LinkTable from "./LinkTable";

export default function LinkContainer() {
  const [links, setLinks] = useState([]);

  function handleAddLink(newLink) {
    setLinks((prevLinks) => [...prevLinks, newLink]);
  }

  function handleRemoveLink(indexToRemove) {
    setLinks((prevLinks) => prevLinks.filter((_, i) => i !== indexToRemove));
  }

  return (
    <div style={{ maxWidth: 900, margin: "0 auto" }}>
      <h1>Fav Links</h1>
      <p>Add links using the form. Remove them from the table.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div>
          <h2>Add a New Link</h2>
          <LinkForm onAddLink={handleAddLink} />
        </div>

        <div>
          <h2>Saved Links</h2>
          <LinkTable links={links} onRemoveLink={handleRemoveLink} />
        </div>
      </div>
    </div>
  );
}