import axiosInstance from "./index";

export async function getPopularMovies() {
  const config = {
    method: "GET",
    url: `/movie/popular`,
    params: {
      language: "ko-KR",
      page: 1,
    },
  };

  const res = await axiosInstance(config);
  return res;
}
