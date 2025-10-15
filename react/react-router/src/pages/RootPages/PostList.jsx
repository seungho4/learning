import { Link, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const sortBy = searchParams.get("sortBy") ?? "id";
    const order = searchParams.get("order") ?? "asc";

    const fetchPosts = async () => {
      setLoading(true);

      const config = {
        // axios 요청 쿼리 파라미터 설정
        params: {
          _sort: sortBy,
          _order: order,
        },
      };

      const res = await axios(`https://dummyjson.com/posts`, config);
      setPosts(res.data.posts);
      setLoading(false);
    };

    fetchPosts();
  }, [searchParams]);

  function handleSortChange(sortBy, order) {
    // 주소(URL)의 쿼리 파라미터(sortBy, order) 설정
    setSearchParams({ sortBy: sortBy, order: order });
  }

  return (
    <div>
      <h1>게시글 목록</h1>
      <div>
        <button
          onClick={() => {
            handleSortChange("title", "asc");
          }}
        >
          제목 오름차순
        </button>
        <button
          onClick={() => {
            handleSortChange("title", "desc");
          }}
        >
          제목 내림차순
        </button>
        <button
          onClick={() => {
            handleSortChange("id", "asc");
          }}
        >
          ID 오름차순
        </button>
        <button
          onClick={() => {
            handleSortChange("id", "desc");
          }}
        >
          ID 내림차순
        </button>
      </div>
      {loading ? (
        <div>로딩 중...</div>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <Link to={`/posts/${post.id}`}>
                No.{post.id} - {post.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
