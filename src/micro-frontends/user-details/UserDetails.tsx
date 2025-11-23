import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, Descriptions, Button, Alert } from "antd";
import { useUserContext } from "../../shared/communication/UserContext";
import { useUserEdit } from "./hooks/useUserEdit";
import { UserForm } from "./UserForm";

export const UserDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedUser } = useUserContext();
  const { values, errors, isSaving, saved, updateField, save } =
    useUserEdit(selectedUser);

  if (!selectedUser || String(selectedUser.id) !== id) {
    // Simple guard — in real MF world you might re-fetch by id
    return (
      <Card>
        <Alert
          type="warning"
          message="No user selected."
          description="Please go back to the list and select a user."
          showIcon
        />
        <Button style={{ marginTop: 16 }} onClick={() => navigate("/")}>
          Back to list
        </Button>
      </Card>
    );
  }

  return (
    <Card
      title={`User Details: ${selectedUser.name}`}
      extra={<Button onClick={() => navigate("/")}>Back to list</Button>}
    >
      <Descriptions bordered size="small" column={1}>
        <Descriptions.Item label="Address">
          {selectedUser.address.street}, {selectedUser.address.suite},{" "}
          {selectedUser.address.city} {selectedUser.address.zipcode}
        </Descriptions.Item>
        <Descriptions.Item label="Company">
          {selectedUser.company.name} – {selectedUser.company.catchPhrase}
        </Descriptions.Item>
      </Descriptions>

      <div style={{ marginTop: 24 }}>
        <UserForm
          values={values}
          errors={errors}
          isSaving={isSaving}
          saved={saved}
          onChange={updateField}
          onSave={save}
        />
      </div>
    </Card>
  );
};