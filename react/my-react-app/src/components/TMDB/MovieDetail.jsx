import { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = `https://api.themoviedb.org/3`;
const API_KEY = import.meta.env["VITE_TMDB_API_KEY"];

export default function MovieDetail() {
  //movies 상태 데이터를 저장하고 있는 변수
  //setmovies 상태 데이터를 바꾸는 함수
  //리액트의 상태(state) 화면을 결정한다 화면에 보여질 데이터를 관리한다
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const config = {
        method: "GET",
        url: `${BASE_URL}/movie/2`,
        headers: {
          "Content-Type": "application/json",
          accept: "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
        params: {
          language: "ko-KR",
        },
      };

      const res = await axios(config);
      //res 객체의 속성 불러오기
      console.log(res["data"]);
      //상태movies를 res의 data로 변경하기
      setMovies(res["data"]);
    }

    fetchData();
  }, []);

  return (
    <div>
      <h1>인기 영화 목록</h1>
{movies.title}
    </div>
  );
}
