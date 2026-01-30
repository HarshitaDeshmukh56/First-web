export default function Sidebar() {
  return (
    <div style={{
      width: "250px",
      backgroundColor: "#e3f2fd",
      padding: "20px",
      borderRight: "1px solid #ccc",
      height: "100%"
    }}>
      <h3 style={{ marginBottom: "15px" }}>Topics</h3>
      <ul style={{ listStyle: "none", padding: 0, lineHeight: "2" }}>
        <li>Introduction</li>
        <li>React Basics</li>
        <li>Components</li>
        <li>Props & State</li>
        <li>Hooks</li>
      </ul>
    </div>
  );
}
