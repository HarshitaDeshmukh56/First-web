export default function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "flex-end",
      alignItems: "center",
      padding: "15px 40px",
      backgroundColor: "#e3f2fd"
    }}>

      <ul style={{
        listStyle: "none",
        display: "flex",
        gap: "25px",
        margin: 0
      }}>
        <li style={{ cursor: "pointer" }}>Home</li>
        <li style={{ cursor: "pointer" }}>About</li>
        <li style={{ cursor: "pointer" }}>Contact Us</li>
      </ul>
    </nav>
  );
}
    
