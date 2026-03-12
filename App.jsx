import { useEffect, useRef } from "react";
function App() {
  const ref1 = useRef();
  const ref2 = useRef();
  useEffect(() => {
    ref1.current.focus();
  }, []);
  function handleRef1(ev) {
    if (ev.key === "Enter") {
      ref2.current.focus();
    }
  }
  return (
    <div className="maindiv">
      <h1>Hello App</h1>
      <input
        type="text"
        ref={ref1}
        onKeyUp={(e) => {
          handleRef1(e);
        }}
      />
      <br />
      <br />
      <br />
      <input type="text" ref={ref2} />
    </div>
  );
}

export default App;