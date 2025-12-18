import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { BsEye, BsEyeSlash } from "react-icons/bs";
import { toast } from "react-toastify";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import { registerNewUserApi } from "../../../../../Store/UserManagement/UserManageSlice";
import { getClientsApi } from "../../../../../Store/UserManagement/ClientSlice";

/* ================= CONSTANTS ================= */

const USER_ROLES = [
  { label: "Super Admin", value: "Super Admin" },
  { label: "Admin", value: "Admin" },
  { label: "Client Admin", value: "Client Admin" },
  { label: "Analyst", value: "Analyst" },
  { label: "Viewer", value: "Viewer" },
  { label: "API User", value: "API User" },
  { label: "QA User", value: "QA User" },
  { label: "Suspended User", value: "Suspended User" },
];

const MODULES = [
  { label: "BrandFence", value: "brandfence" },
  { label: "BreachFence", value: "breachfence" },
  { label: "PerimeterFence", value: "perimeterfence" },
  { label: "BotFence", value: "botfence" },
];

const PERMISSIONS = [
  { label: "Create", value: "create" },
  { label: "Update", value: "update" },
  { label: "Delete", value: "delete" },
  { label: "Takedown", value: "takedown" },
  { label: "Export", value: "export" },
  { label: "Report", value: "report" },
];

/* ================= COMPONENT ================= */

export default function AddUserModal({ open, onClose, onSuccess }) {
  const dispatch = useDispatch();

  /* ---------- FORM STATE ---------- */
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [role, setRole] = useState("Analyst");
  const [modules, setModules] = useState([]);
  const [permissions, setPermissions] = useState([]);

  /* ---------- CLIENT STATE ---------- */
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState("");

  /* ---------- UI STATE ---------- */
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  /* ---------- ROLE FLAGS ---------- */
  const isSuperAdmin = role === "Super Admin";
  const isAdmin = role === "Admin";
  const isClientAdmin = role === "Client Admin";

  const showModules = !isSuperAdmin;
  const showPermissions = !isSuperAdmin && !isAdmin && !isClientAdmin;

  /* ---------- RESET ON OPEN ---------- */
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
      setClients([]);
      setSelectedClient("");
      setShowPassword(false);
      setShowConfirmPassword(false);
      setIsSubmitting(false);
    }
  }, [open]);

  /* ---------- FETCH CLIENTS ---------- */
  useEffect(() => {
    if (open && isClientAdmin) {
      dispatch(getClientsApi())
        .unwrap()
        .then((res) => {
          setClients(res.data || []);
        })
        .catch(() => {
          toast.error("Failed to load clients");
        });
    }
  }, [dispatch, open, isClientAdmin]);

  /* ---------- HELPERS ---------- */
  const toggleValue = (value, setState) => {
    setState((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  /* ---------- SUBMIT ---------- */
  const handleSubmit = async () => {
    if (!firstName.trim()) return toast.error("Please enter first name");
    if (!lastName.trim()) return toast.error("Please enter last name");
    if (!userName.trim()) return toast.error("Please enter email");
    if (!password) return toast.error("Please enter password");
    if (password !== confirmPassword)
      return toast.error("Passwords do not match");

    if (isClientAdmin && !selectedClient)
      return toast.error("Please select client");

    if (showModules && !modules.length)
      return toast.error("Select at least one module");

    if (showPermissions && !permissions.length)
      return toast.error("Select at least one permission");

    const permissionsObject = permissions.reduce((acc, perm) => {
      acc[perm] = true;
      return acc;
    }, {});
    const payload = {
      email: userName.trim(),
      password,
      role,
      name: `${firstName.trim()} ${lastName.trim()}`.trim(),

      ...(showModules && { allowed_modules: modules }),
      ...(showPermissions && { permissions: permissionsObject }),
      ...(isClientAdmin && { client_id: selectedClient }),
    };

    try {
      setIsSubmitting(true);
      await dispatch(registerNewUserApi(payload)).unwrap();
      toast.success("User created successfully");
      onClose();
      onSuccess?.();
    } catch {
      toast.error("Failed to create user");
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ================= UI ================= */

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

        <Select
          label="Role"
          value={role}
          onChange={setRole}
          options={USER_ROLES}
        />

        {/* CLIENT DROPDOWN */}
        {isClientAdmin && (
          <Select
            label="Client"
            value={selectedClient}
            onChange={setSelectedClient}
            options={clients.map((c) => ({
              label: c.name,
              value: c.id,
            }))}
          />
        )}

        {showModules && (
          <MultiSelect
            label="Modules"
            options={MODULES}
            selected={modules}
            onToggle={(v) => toggleValue(v, setModules)}
          />
        )}

        {showPermissions && (
          <MultiSelect
            label="Permissions"
            options={PERMISSIONS}
            selected={permissions}
            onToggle={(v) => toggleValue(v, setPermissions)}
          />
        )}
      </div>
    </Modal>
  );
}

/* ================= UI HELPERS ================= */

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
        <option value="">Select</option>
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
          <label key={o.value} className="flex items-center gap-2 text-sm">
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
