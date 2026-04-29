import { useState, useEffect } from "react";
import img1 from "./assets/img1.jpg";
import img2 from "./assets/img2.jpg";
import img3 from "./assets/img3.jpg";
function App() {
  const data = [
    { id: 1, title: "CARD ", body: "Yusri", image: img1 },
    { id: 2, title: "CARD", body: "Netlab", image: img2 },
    { id: 3, title: "CARD", body: "Math", image: img3 },
  ];

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`${count} habis dibagi 10`);
    }
  }, [count]);

  return (
    <div className="min-h-screen bg-blue-500">

      {/* NAVBAR */}
      <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <h1 className="font-bold text-xl">YusriSukur</h1>
        <div className="flex gap-6">
          <p className="cursor-pointer hover:underline">Home</p>
          <p className="cursor-pointer hover:underline">Profile</p>
          <p className="cursor-pointer hover:underline">Contact</p>
        </div>
      </nav>

      {/* CARD */}
      <div className="p-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {data.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded-xl shadow-md">
            <img
              src={item.image}
              className="mb-3 rounded-lg w-full h-40 object-cover"
            />
            <h2 className="font-bold text-lg text-gray-800">{item.title}</h2>
            <p className="text-gray-600 text-sm">{item.body}</p>
          </div>
        ))}
      </div>

      {/* COUNTER */}
<div className="flex flex-col items-center justify-center mt-6 pb-10">
  <h2 className="text-2xl font-bold mb-2 text-black">
    Counter Demo
  </h2>

  <h1 className="text-4xl mb-4 text-black">
    {count}
  </h1>

  <div className="flex gap-4">
    <button
      onClick={() => setCount(count - 1)}
      className="bg-blue-300 hover:bg-blue-400 text-black px-5 py-2 rounded text-xl"
    >
      -
    </button>

    <button
      onClick={() => setCount(0)}
      className="bg-blue-300 hover:bg-blue-400 text-black px-5 py-2 rounded"
    >
      Reset
    </button>

    <button
      onClick={() => setCount(count + 1)}
      className="bg-blue-300 hover:bg-blue-400 text-black px-5 py-2 rounded text-xl"
    >
            +
          </button>
        </div>
      </div>

    </div>
  );
}

export default App;