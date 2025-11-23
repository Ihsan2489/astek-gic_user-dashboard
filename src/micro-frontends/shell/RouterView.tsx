import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { UserList } from "../user-list/UserList";
import { UserDetails } from "../user-details/UserDetails";

export const RouterView: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<UserList />} />
      <Route path="/users/:id" element={<UserDetails />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};