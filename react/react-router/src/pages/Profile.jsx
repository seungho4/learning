import React from "react";


export default function Profile() {
  const isLogin = false;

  if (isLogin === false) {
    return <Navigate to="/"></Navigate>;
  }
  return <div>사용자 정보</div>;
}
