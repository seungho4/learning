import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <Link to="/">홈</Link>
      <Link to="/about">소개</Link>
    </div>
  );
}