import { useState } from "react";

function ChangeText() {
  const [text, setText] = useState("Hello");

  return (
    <div>
      <h2>{text}</h2>
      <button onClick={() => setText("Text Changed!")}>
        Click Me
      </button>
    </div>
  );
} 

export default(ChangeText);