import React from "react";

import { NavLink, Outlet } from "react-router-dom";
export default function AuthLayout() {
  const getActiveStyle = ({ isActive }) => {
    return {
      color: isActive ? "red" : "",
    };
  };
  return (
    <div>
      <div className="flex gap-2">
        <NavLink style={getActiveStyle} to="/auth">
          인증 홈페이지
        </NavLink>
        <NavLink style={getActiveStyle} to="/auth/login">
          로그인
        </NavLink>
        <NavLink style={getActiveStyle} to="/auth/signup">
          회원가입
        </NavLink>
      </div>
      <Outlet />
    </div>
  );
}
