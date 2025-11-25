
import { Link } from "react-router-dom";

export default function Spiderman() {
  return (
    <div style={{ textAlign: "center", maxWidth: "600px", margin: "auto" }}>
      <h1>Spider-Man: No Way Home</h1>

      <img
        src="https://upload.wikimedia.org/wikipedia/pt/thumb/2/2b/Spider-Man_No_Way_Home_-_The_More_Fun_Stuff_Version_poster.jpg/250px-Spider-Man_No_Way_Home_-_The_More_Fun_Stuff_Version_poster.jpg"
        alt="Spiderman"
        style={{
          width: "100%",
          borderRadius: "10px",
          marginBottom: "20px",
          boxShadow: "0 0 15px red",
        }}
      />

      <p style={{ fontSize: "18px" }}>
        Peter Parker enfrenta uma ameaça multiversal após ter sua identidade
        revelada e pede ajuda ao Doutor Estranho.
      </p>

      <Link style={{ color: "red", fontSize: "20px" }} to="/filmes">
        ⬅ Voltar
      </Link>
    </div>
  );
}

