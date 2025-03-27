import Cards from "../../components/Cards/Cards";
import "./Home.css";
import { useEffect, useState } from "react";
import { fetchMessage } from "../../api"; // Import the API function

function Home() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchMessage().then(setMessage);
  }, []);

  return (
    <>
      <div className="home-items">
        <div>
          <h1>Mine Geology Division</h1>
        </div>
        <div className="org-chart">
          <Cards />
          <div>insert line here</div>
          <div className="second-row">
            <div>
              <Cards />
            </div>
            <div>
              <Cards />
            </div>
          </div>
        </div>
        <p>{message}</p>
      </div>
    </>
  );
}

export default Home;
