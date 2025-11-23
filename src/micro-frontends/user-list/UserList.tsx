import React from "react";
import { Card, Alert, Space, Typography } from "antd";
import { useUsers } from "./hooks/useUsers";
import { SearchBar } from "./SearchBar";
import { UserTable } from "./UserTable";

export const UserList: React.FC = () => {
  const {
    users,
    total,
    page,
    pageSize,
    loading,
    error,
    search,
    setSearch,
    setPage,
  } = useUsers();

  return (
    <Card title="Users" bordered>
      <Space direction="vertical" style={{ width: "100%" }} size="middle">
        <Typography.Text type="secondary">
          Search, paginate, and select a user to view details.
        </Typography.Text>
        <SearchBar value={search} onChange={setSearch} />
        {error && <Alert type="error" message={error} showIcon />}
        <UserTable
          users={users}
          loading={loading}
          page={page}
          pageSize={pageSize}
          total={total}
          onPageChange={setPage}
        />
      </Space>
    </Card>
  );
};