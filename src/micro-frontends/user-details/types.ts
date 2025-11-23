import { User } from "../../shared/types/User";

export type EditableUser = Pick<
  User,
  "id" | "name" | "username" | "email" | "phone" | "website"
>;

export interface EditableUserProps {
  values: EditableUser | null;
  errors: Partial<Record<keyof EditableUser, string>>;
  isSaving: boolean;
  saved: boolean;
  onChange: (field: keyof EditableUser, value: string) => void;
  onSave: () => void;
}