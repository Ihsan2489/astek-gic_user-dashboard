import React, { useCallback } from "react";
import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useNavigate } from "react-router-dom";
import { User } from "../../shared/types/User";
import { useUserContext } from "../../shared/communication/UserContext";

interface Props {
  users: User[];
  loading: boolean;
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

export const UserTable: React.FC<Props> = ({
  users,
  loading,
  page,
  pageSize,
  total,
  onPageChange,
}) => {
  const navigate = useNavigate();
  const { setSelectedUser } = useUserContext();

  const onRowClick = useCallback(
    (user: User) => {
      setSelectedUser(user); // communication to details MF
      navigate(`/users/${user.id}`);
    },
    [navigate, setSelectedUser]
  );

  const columns: ColumnsType<User> = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Username", dataIndex: "username", key: "username" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Company", dataIndex: ["company", "name"], key: "company" },
    { title: "City", dataIndex: ["address", "city"], key: "city" },
  ];

  return (
    <Table<User>
      rowKey="id"
      columns={columns}
      dataSource={users}
      loading={loading}
      pagination={{
        current: page,
        pageSize,
        total,
        onChange: onPageChange,
      }}
      onRow={(record) => ({
        onClick: () => onRowClick(record),
        style: { cursor: "pointer" },
      })}
    />
  );
};