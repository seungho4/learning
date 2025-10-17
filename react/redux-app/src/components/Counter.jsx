//전역 상태를 불러와서 화면에 표시하는 컴포넌트
import { useSelector } from "react-redux";

import { useEffect } from "react";
export default function Counter() {
  const count = useSelector((state) => state.counter.count);

  useEffect(() => {
    console.log(count);
  }, []);
  return <div>Count: {count}</div>;
}
