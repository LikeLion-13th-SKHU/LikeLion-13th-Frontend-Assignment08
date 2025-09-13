import { useEffect, useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const increase = () => setCount((c) => c + 1);

  useEffect(() => {
    console.log("count 변경됨:", count);
  }, [count]);

  return (
    <div className="card">
      <button className="btn" onClick={increase}>증가</button>
      <p className="count">{count}</p>
    </div>
  );
}
