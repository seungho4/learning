import axios from "axios";

const API_KEY = import.meta.env["VITE_TMDB_API_KEY"];
// create(): axios 객체를 생성
// 객체 : 속성(key - value) 구성된 자료형
const axiosInstance = axios.create({
  // axios 객체가 가질 속성의 정보
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    "Content-Type": "application/json",
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
  params: {
    language: "ko-KR",
  },
  timeout: 5000,
});

axiosInstance["interceptors"]["response"].use(
  (response) => {
    console.log("통신 성공 응답 인터셉터");

    return response["data"];
  },

  (error) => {
    if (error.response.status === 401) {
      alert("인증에 문제가 있습니다.");
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
