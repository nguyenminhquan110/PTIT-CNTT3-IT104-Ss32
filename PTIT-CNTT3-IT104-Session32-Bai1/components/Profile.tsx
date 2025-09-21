// components/Profile.tsx
import React from "react";
import { useSelector } from "react-redux";

export default function Profile() {
  const user = useSelector((state: any) => state.user);

  return (
    <div>
      <h3>Thông tin cá nhân</h3>
      <p>Id: {user.id}</p>
      <p>Họ và tên: {user.userName}</p>
      <p>Giới tính: {user.gender}</p>
      <p>Ngày sinh: {user.dateBirth}</p>
      <p>Địa chỉ: {user.address}</p>
    </div>
  );
}
