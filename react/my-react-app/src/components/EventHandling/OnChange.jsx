import React from "react";

// change 이벤트의 핸들러 함수 정의
// 핸들러 함수 이름 규칙: handle이벤트명

export default function OnChange() {
  //이벤트 핸들러의 event 객체 : 이벤트 정보 저장한 객체
  function handleChange(event) {
    console.log(event);
    //이벤트가 발생한 요소의 정보
    console.log(event["target"]);
    //이벤트가 발생한 입력 요소의 사용자 입력 값
    console.log(event["target"]["value"]);
  }
  //실습 1.
  function handleNumberChange(event) {
    //사용자가 입력 값이 10보다 작으면
    //console.log()를 사용해서 "10보다 작은 수"라고 출력
  }
  return (
    <div>
      {/* 실습2 */}
      {/* onChange 이벤트 속성에서 이벤트 객체를 전달하면서 handleNumberChange 호출 */}
      <input type="number"
      onChange={()=>{handleChange()}}
      />

      <input
        type="text"
        className="w-7xl border-4 border-amber-400 p-2 m-2"
        // 이벤트 객체 event는 화살표 함수의 매개변수
        onChange={(event) => {
          // handleChange 함수 호출
          // event 인자는 그럼 어디서? 화살표 함수의 매개변수 event 에서 가져온다
          handleChange(event);
        }}
      />
    </div>
  );
}
