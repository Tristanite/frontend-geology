import Cards from "../../components/Cards/Cards";
import { useEffect, useState } from "react";
import { fetchMessage } from "../../api"; // Import the API function

export default function Home() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchMessage().then(setMessage);
  }, []);

  return (
    <div className="w-[80vw] h-[calc(100vh-75px)] mx-auto pt-[75px] flex flex-col">
      <div>
        <h1 className="font-extrabold text-[83px] py-12 text-center">
          Mine Geology Division
        </h1>
      </div>
      <div className="w-[80vw] flex flex-col items-center">
        <Cards />
        <div>insert line here</div>
        <div className="w-[80vw] flex justify-evenly">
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
  );
}
