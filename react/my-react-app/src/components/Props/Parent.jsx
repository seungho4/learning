import React from "react";
import Child from "./Child";

export default function Parent() {
  return (
    <div>
      {/* 숫자-중괄호, 문자열-큰따옴표 */}
      <Child name="홍길동" age={20} />
      <Child name="김철수" age={25} />
      <Child name="영희" age={30} />
    </div>
  );
}
