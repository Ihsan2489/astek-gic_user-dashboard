import React from "react";
import { Alert, Button, Form, Input, Space } from "antd";
import { EditableUserProps } from "./types";

export interface UserFormProps extends EditableUserProps {}

export const UserForm: React.FC<UserFormProps> = ({
  values,
  errors,
  isSaving,
  saved,
  onChange,
  onSave,
}) => {
  if (!values) return null;

  return (
    <Space direction="vertical" style={{ width: "100%" }} size="middle">
      {saved && (
        <Alert type="success" message="Changes saved (local only)" showIcon />
      )}
      <Form layout="vertical" onFinish={onSave}>
        <Form.Item
          label="Name"
          validateStatus={errors.name ? "error" : ""}
          help={errors.name}
        >
          <Input
            value={values.name}
            onChange={(e) => onChange("name", e.target.value)}
          />
        </Form.Item>

        <Form.Item
          label="Username"
          validateStatus={errors.username ? "error" : ""}
          help={errors.username}
        >
          <Input
            value={values.username}
            onChange={(e) => onChange("username", e.target.value)}
          />
        </Form.Item>

        <Form.Item
          label="Email"
          validateStatus={errors.email ? "error" : ""}
          help={errors.email}
        >
          <Input
            value={values.email}
            onChange={(e) => onChange("email", e.target.value)}
          />
        </Form.Item>

        <Form.Item label="Phone">
          <Input
            value={values.phone}
            onChange={(e) => onChange("phone", e.target.value)}
          />
        </Form.Item>

        <Form.Item label="Website">
          <Input
            value={values.website}
            onChange={(e) => onChange("website", e.target.value)}
          />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={isSaving}>
            Save
          </Button>
        </Form.Item>
      </Form>
    </Space>
  );
};