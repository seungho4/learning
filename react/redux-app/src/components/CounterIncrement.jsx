import { useDispatch } from "react-redux";
import { increment } from "../store/counterSlice";

export default function CounterIncrement() {
  const dispatch = useDispatch();

  function handleIncrement() {

    dispatch(increment());
  }

  return (
    <div>
      <button onClick={() => handleIncrement()}>1증가</button>
    </div>
  );
}
