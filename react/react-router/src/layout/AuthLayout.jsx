import React from "react";

import { NavLink, Outlet } from "react-router-dom";
export default function AuthLayout() {
  return
  <div>
    <div className="flex gap-2">
      <NavLink className={ } to="/auth">
        인증 홈페이지
      </NavLink>
    </div>
    <Outlet />
  </div>;
}
