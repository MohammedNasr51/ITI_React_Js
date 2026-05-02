import { useState } from "react";

export default function Game() {
  const countries = [
    ["Egypt", "Cairo"],
    ["UK", "London"],
    ["France", "Paris"],
  ];
  const [active, setActive] = useState([]);

  function handleActive(cntry) {
    console.log(cntry);
    let newCntries = [...active].flat();
    const country = newCntries.includes(cntry);
    if (!country&&newCntries.length<2) {
        newCntries.push(cntry);
        if (newCntries.length == 2) {
            
        }
    } else {
      newCntries = newCntries.filter((cnt) => cnt != cntry);
      console.log(newCntries);
    }
    setActive(newCntries);
  }
  // arr.sort(() => Math.random() - 0.5);
  const flatedSortedCountries = countries
    .flat()
    .sort(() => Math.random() - 0.5);
  return (
    <div className="flex gap-3 my-3 mx-2">
      {flatedSortedCountries.map((cntry) => (
        <div
          key={cntry}
          className={`border px-3 py-2 rounded cursor-pointer ${active.includes(cntry) ? "bg-blue-500 text-white" : ""}`}
          onClick={() => handleActive(cntry)}
        >
          {cntry}
        </div>
      ))}
    </div>
  );
}
