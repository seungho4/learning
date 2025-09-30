import { useState } from "react";

export default function StateBasic() {
  const [somethingState, setSomethingState] = useState();
  const [something, setSomething] = useState("문자열");

  const [array, setArray] = useState([1, 2, 3]);

  const [string, setString] = useState("상태 변경");


  function handClick() {
  
    const newArray = [...array, 4]
    
    setArray(newArray)

    console.log("상태 변경")
}


  return;
  <div>
    <button
      onClick={() => {
        handClick();
      }}
    >
      원소 추가
    </button>
    {array.map((element) => {
      return <li>{element}</li>;
    })}
  </div>;
}
