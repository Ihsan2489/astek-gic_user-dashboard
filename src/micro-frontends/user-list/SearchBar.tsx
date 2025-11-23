import React from "react";
import { Input } from "antd";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar: React.FC<Props> = ({ value, onChange }) => (
  <Input.Search
    placeholder="Search by name, username, or email"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    allowClear
  />
);