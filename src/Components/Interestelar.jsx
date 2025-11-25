
import { Link } from "react-router-dom";

export default function Interestelar() {
  return (
    <div style={{ textAlign: "center", maxWidth: "600px", margin: "auto" }}>
      <h1>Interestelar</h1>

      <img
        src="https://br.web.img3.acsta.net/pictures/14/10/31/20/39/476171.jpg"
        alt="Interestelar"
        style={{
          width: "100%",
          borderRadius: "10px",
          marginBottom: "20px",
          boxShadow: "0 0 15px cyan",
        }}
      />

      <p style={{ fontSize: "18px" }}>
        Um grupo de astronautas viaja através de um buraco de minhoca para
        salvar a humanidade buscando um novo planeta habitável.
      </p>

      <Link style={{ color: "cyan", fontSize: "20px" }} to="/filmes">
        ⬅ Voltar
      </Link>
    </div>
  );
}
