import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [userData, setUserData] = useState([]);

  const getData = async () => {
    const response = await axios(
      "https://picsum.photos/v2/list?page=2&limit=100",
    );

    setUserData(response.data);
  };

  useEffect(function () {
    getData();
  }, []);

  let gettingData = <h3 className="text-xs text-gray-400 p-10 ">Data Not Available</h3>

  if (userData.length > 0) {
    gettingData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <a href={elem.url} target="_">
            <div className="">
              <img
                className="w-55   h-50  object-cover rounded-md flex flex-col"
                src={elem.download_url}
                alt=""
              />
            </div>
            <h1 className="ml-3">{elem.author}</h1>
          </a>
        </div>
      );
    });
  }

  return (
    <div>
      <div className="bg-white overflow-auto  h-screen">
        <div className="ml-10 flex flex-wrap gap-5 text-xl font-bold">
          {gettingData}
        </div>
      </div>

      <div className="gap-6 flex justify-center p-4 items-center">

        <button className="bg-amber-500 text-black px-4 py-2 font-semibold active:scale-95  text-sm cursor-pointer rounded">Prev</button>

        <button  className="bg-amber-500 px-4 py-2 font-semibold active:scale-95  text-black text-sm cursor-pointer rounded">Next</button>
      </div>
    </div>
  );
};

export default App;
