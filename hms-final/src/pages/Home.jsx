import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="front-bg">
      <div className="container">
        <img src="/logo.png" width="100" />

        <p>Your Health, Our Priority</p>

        <button className="primary" onClick={() => navigate("/login")}>
          Enter
        </button>
      </div>
    </div>
  );
}

export default Home;