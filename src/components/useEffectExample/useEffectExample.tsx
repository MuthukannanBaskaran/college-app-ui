import { useEffect, useState } from "react";
import "./useEffectExample.css";

export default function UseEffectExample() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchAllStudents() {
    try {
      const _response = await fetch("http://localhost:5032/api/student/all");
      if (!_response.ok) {
        console.log("Error occured");
        setLoading(true);
        return;
      }
      const _result = await _response.json();
      console.log("Data", _result.data);
      setStudents(_result.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(true);
    }
  }

  useEffect(() => {
    setTimeout(() => {
      fetchAllStudents();
    }, 500);
  }, []);

  if (loading) {
    return <h1 className="heading1">Loading....</h1>;
  } else {
    return (
      <>
        <h1 className="heading1">Students Data Retrieved. Count: {students.length}</h1>
        <CalculateWindowSize />
        <DisplayClock />
        <CounterAfterRender />
      </>
    );
  }
}

function CalculateWindowSize() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    function handleResize() {
      console.log("handleResize called", width);
      setWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      console.log("handleResize stopped", width);
      window.removeEventListener("resize", handleResize);
    };
  }, [width]);

  return <h2>Window Width: {width}px</h2>;
}

function DisplayClock() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return <h2>{currentTime.toLocaleTimeString()}</h2>;
}

function CounterAfterRender() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count > 0) document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount((previous) => previous + 1)}>Increment</button>
    </div>
  );
}
