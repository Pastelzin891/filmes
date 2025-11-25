
import { Link } from "react-router-dom";

export default function Filmes() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1 style={{ marginBottom: "30px" }}>🎬 Filmes 2025</h1>

      <ul style={{ listStyle: "none", padding: 0, fontSize: "22px" }}>
        <li style={{ marginBottom: "15px" }}>
          <Link style={{ color: "cyan" }} to="/filmes/interestelar">
            Interestelar
          </Link>
        </li>

        <li style={{ marginBottom: "15px" }}>
          <Link style={{ color: "cyan" }} to="/filmes/oppenheimer">
            Oppenheimer
          </Link>
        </li>

        <li>
          <Link style={{ color: "cyan" }} to="/filmes/spiderman">
            Spider-Man • No Way Home
          </Link>
        </li>
      </ul>
    </div>
  );
}
