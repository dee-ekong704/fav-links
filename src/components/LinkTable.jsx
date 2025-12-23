export default function LinkTable({ links, onRemoveLink }) {
    return (
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>URL</th>
            <th style={thStyle}>Remove</th>
          </tr>
        </thead>
  
        <tbody>
          {links.map((link, index) => (
            <tr key={index}>
              <td style={tdStyle}>{link.name}</td>
              <td style={tdStyle}>
                <a href={link.url} target="_blank" rel="noreferrer">
                  {link.url}
                </a>
              </td>
              <td style={tdStyle}>
                <button onClick={() => onRemoveLink(index)}>Delete</button>
              </td>
            </tr>
          ))}
  
          {links.length === 0 && (
            <tr>
              <td style={tdStyle} colSpan={3}>
                No links yet. Add one on the left.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    );
  }
  
  const thStyle = {
    borderBottom: "2px solid #ddd",
    textAlign: "left",
    padding: 10,
  };
  
  const tdStyle = {
    borderBottom: "1px solid #eee",
    padding: 10,
  };