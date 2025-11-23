import { useEffect, useState } from "react";
import { User } from "../../../shared/types/User";

const STORAGE_KEY = "user_edits";

type EditableUser = Pick<
  User,
  "id" | "name" | "username" | "email" | "phone" | "website"
>;

interface EditState {
  values: EditableUser | null;
  errors: Partial<Record<keyof EditableUser, string>>;
  isSaving: boolean;
  saved: boolean;
}

const loadEdits = (): Record<number, EditableUser> => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
};

const saveEditsToStorage = (map: Record<number, EditableUser>) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
};

export const useUserEdit = (user: User | null) => {
  const [state, setState] = useState<EditState>({
    values: null,
    errors: {},
    isSaving: false,
    saved: false,
  });

  useEffect(() => {
    if (!user) return;
    const stored = loadEdits();
    const merged: EditableUser = {
      id: user.id,
      name: stored[user.id]?.name ?? user.name,
      username: stored[user.id]?.username ?? user.username,
      email: stored[user.id]?.email ?? user.email,
      phone: stored[user.id]?.phone ?? user.phone,
      website: stored[user.id]?.website ?? user.website,
    };
    setState((prev) => ({ ...prev, values: merged, errors: {}, saved: false }));
  }, [user]);

  const validate = (values: EditableUser): EditState["errors"] => {
    const errors: EditState["errors"] = {};
    if (!values.name.trim()) errors.name = "Name is required";
    if (!values.username.trim()) errors.username = "Username is required";
    if (!values.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      errors.email = "Invalid email format";
    }
    return errors;
  };

  const updateField = (field: keyof EditableUser, value: string) => {
    setState((prev) => {
      if (!prev.values) return prev;
      const values = { ...prev.values, [field]: value };
      const errors = validate(values);
      return { ...prev, values, errors, saved: false };
    });
  };

  const save = async () => {
    if (!state.values) return;
    const errors = validate(state.values);
    if (Object.keys(errors).length > 0) {
      setState((prev) => ({ ...prev, errors }));
      return;
    }

    // optimistic UI: mark saving immediately
    setState((prev) => ({ ...prev, isSaving: true, saved: false }));

    // simulate network latency
    await new Promise((res) => setTimeout(res, 600));

    const map = loadEdits();
    map[state.values.id] = state.values;
    saveEditsToStorage(map);

    setState((prev) => ({ ...prev, isSaving: false, saved: true }));
  };

  return {
    values: state.values,
    errors: state.errors,
    isSaving: state.isSaving,
    saved: state.saved,
    updateField,
    save,
  };
};