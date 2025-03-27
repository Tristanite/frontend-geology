import { useEffect, useState } from "react";
import { fetchMessage } from "../../api"; // Import the API function

export default function Home() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchMessage().then(setMessage);
  }, []);

  return (
    <>
      <div className="mx-auto pt-[75px] flex flex-col">
        <div>
          <h1 className="font-extrabold text-[83px] py-12 text-center">
            Mine Geology Division
          </h1>
        </div>
        <div>
        </div>
        <p>hello</p>
        <p>{message}</p>
      </div>
    </>
  );
}
