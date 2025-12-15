import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { BsEye, BsEyeSlash } from "react-icons/bs";
import { toast } from "react-toastify";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import { registerNewUserApi } from "../../../../../Store/UserManagement/UserManageSlice";

const USER_ROLES = [
  { label: "Super Admin", value: "super_admin" },
  { label: "Admin", value: "Admin" },
  { label: "Client Admin", value: "Client" },
  { label: "Analyst", value: "Analyst" },
  { label: "Viewer", value: "viewer" },
  { label: "API User", value: "api_user" },
  { label: "QA User", value: "qa_user" },
  { label: "Suspended User", value: "suspended_user" },
];

const MODULES = [
  { label: "BrandFence", value: "brandfence" },
  { label: "BreachFence", value: "breachfence" },
  { label: "PerimeterFence", value: "perimeterfence" },
  { label: "BotFence", value: "botfence" },
];

const PERMISSIONS = [
  { label: "Overview", value: "overview" },
  { label: "Table", value: "table" },
  { label: "Export", value: "export" },
];

export default function AddUserModal({ open, onClose, onSuccess }) {
  const dispatch = useDispatch();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [role, setRole] = useState("Analyst");
  const [modules, setModules] = useState([]);
  const [permissions, setPermissions] = useState([]);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setFirstName("");
      setLastName("");
      setUserName("");
      setPassword("");
      setConfirmPassword("");
      setRole("Analyst");
      setModules([]);
      setPermissions([]);
      setShowPassword(false);
      setShowConfirmPassword(false);
      setIsSubmitting(false);
    }
  }, [open]);

  const toggleValue = (value, setState) => {
    setState((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleSubmit = async () => {
    if (!firstName.trim()) return toast.error("Please enter first name");
    if (!lastName.trim()) return toast.error("Please enter last name");
    if (!userName.trim()) return toast.error("Please enter email");
    if (!password) return toast.error("Please enter password");
    if (password !== confirmPassword)
      return toast.error("Passwords do not match");
    if (!modules.length) return toast.error("Select at least one module");
    if (!permissions.length)
      return toast.error("Select at least one permission");

    const payload = {
      email: userName.trim(),
      password,
      role,
      modules,
      permissions,
      name: `${firstName.trim()} ${lastName.trim()}`.trim(),
    };

    try {
      setIsSubmitting(true);
      await dispatch(registerNewUserApi(payload)).unwrap();
      toast.success("User created successfully");
      onClose();
      onSuccess?.();
    } catch (err) {
      console.error("Create user failed:", err);
      toast.error("Failed to create user");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="New User"
      footer={
        <div className="w-full flex justify-center">
          <Button
            className="w-1/3 max-w-xs"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Adding..." : "Add User"}
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Names */}
        <TwoColumn>
          <Input label="First Name" value={firstName} onChange={setFirstName} />
          <Input label="Last Name" value={lastName} onChange={setLastName} />
        </TwoColumn>

        <Input label="Email" value={userName} onChange={setUserName} />

        <PasswordInput
          label="Create Password"
          value={password}
          show={showPassword}
          onToggle={() => setShowPassword((v) => !v)}
          onChange={setPassword}
        />

        <PasswordInput
          label="Confirm Password"
          value={confirmPassword}
          show={showConfirmPassword}
          onToggle={() => setShowConfirmPassword((v) => !v)}
          onChange={setConfirmPassword}
        />

        {/* Role */}
        <Select
          label="Role"
          value={role}
          onChange={setRole}
          options={USER_ROLES}
        />

        {/* Modules Multi Select */}
        <MultiSelect
          label="Modules"
          options={MODULES}
          selected={modules}
          onToggle={(v) => toggleValue(v, setModules)}
        />

        {/* Permissions Multi Select */}
        <MultiSelect
          label="Permissions"
          options={PERMISSIONS}
          selected={permissions}
          onToggle={(v) => toggleValue(v, setPermissions)}
        />
      </div>
    </Modal>
  );
}

function Input({ label, value, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-black">{label}</label>
      <input
        className="w-full rounded-lg border px-3 py-2 text-sm bg-[#F5F5F5] border-[#BDBDBD]"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-black">{label}</label>
      <select
        className="w-full rounded-lg border px-3 py-2 text-sm border-gray-200"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function MultiSelect({ label, options, selected, onToggle }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-black">{label}</label>
      <div className="grid grid-cols-5 gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex items-center gap-2 cursor-pointer text-sm"
          >
            <input
              type="checkbox"
              checked={selected.includes(o.value)}
              onChange={() => onToggle(o.value)}
            />
            {o.label}
          </label>
        ))}
      </div>
    </div>
  );
}

function PasswordInput({ label, value, show, onToggle, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-black">{label}</label>
      <div className="flex items-center gap-2 rounded-lg border px-3 py-2 bg-[#F5F5F5] border-[#BDBDBD]">
        <input
          type={show ? "text" : "password"}
          className="w-full text-sm outline-none bg-transparent"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <button type="button" onClick={onToggle}>
          {show ? <BsEyeSlash /> : <BsEye />}
        </button>
      </div>
    </div>
  );
}

function TwoColumn({ children }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">{children}</div>
  );
}
