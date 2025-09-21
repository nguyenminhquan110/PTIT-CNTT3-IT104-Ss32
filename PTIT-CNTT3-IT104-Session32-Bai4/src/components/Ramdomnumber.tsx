// components/RandomNumber.tsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";

export default function RandomNumber() {
  const numbers = useSelector((state: any) => state.random.numbers);
  const dispatch = useDispatch();

  const generateNumber = () => {
    const random = Math.floor(Math.random() * 100); // 0 → 99
    dispatch({ type: "ADD_RANDOM_NUMBER", payload: random });
  };

  return (
    <div>
      <h3>[{numbers.join(",")}]</h3>
      <button onClick={generateNumber}>Generate Random Number</button>
    </div>
  );
}
