import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { BsEye, BsEyeSlash } from "react-icons/bs";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import { registerNewUserApi } from "../../../../../Store/UserManagement/UserManageSlice";
import { toast } from "react-toastify";

export default function AddUserModal({ open, onClose, onSuccess }) {
  const dispatch = useDispatch();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("Analyst");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // reset form whenever modal opens
  useEffect(() => {
    if (open) {
      setFirstName("");
      setLastName("");
      setUserName("");
      setPassword("");
      setConfirmPassword("");
      setRole("Analyst");
      setShowPassword(false);
      setShowConfirmPassword(false);
      setIsSubmitting(false);
    }
  }, [open]);

  const handleSubmit = async () => {
    if (!firstName.trim()) {
      toast.error("Please enter first name");
      return;
    }
    if (!lastName.trim()) {
      toast.error("Please enter last name");
      return;
    }
    if (!userName.trim()) {
      toast.error("Please enter email");
      return;
    }
    if (!password) {
      toast.error("Please enter password");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    const payload = {
      email: userName.trim(),
      password,
      role,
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
        {/* First / Last name */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-[#000000]">
              First Name
            </label>
            <input
              type="text"
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none text-[#A1A1A1] bg-[#F5F5F5] border-[#BDBDBD]"
              placeholder="Enter the first name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-[#000000]">
              Last Name
            </label>
            <input
              type="text"
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none text-[#A1A1A1] bg-[#F5F5F5] border-[#BDBDBD]"
              placeholder="Enter the last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>

        {/* User name (email) */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-[#000000]">Email</label>
          <input
            type="text"
            className="w-full rounded-lg border px-3 py-2 text-sm outline-none text-[#A1A1A1] bg-[#F5F5F5] border-[#BDBDBD]"
            placeholder="Enter the user name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-[#000000]">
            Create Password
          </label>
          <div className="flex items-center gap-2 rounded-lg border px-3 py-2 bg-[#F5F5F5] border-[#BDBDBD]">
            <input
              type={showPassword ? "text" : "password"}
              className="w-full text-sm outline-none border-none bg-transparent text-[#A1A1A1]"
              placeholder="Enter the password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="text-gray-500"
              onClick={() => setShowPassword((v) => !v)}
            >
              {showPassword ? <BsEyeSlash /> : <BsEye />}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-[#000000]">
            Confirm Password
          </label>
          <div className="flex items-center gap-2 rounded-lg border bg-[#F5F5F5] border-[#BDBDBD] px-3 py-2">
            <input
              type={showConfirmPassword ? "text" : "password"}
              className="w-full text-sm outline-none border-none bg-transparent text-[#A1A1A1]"
              placeholder="Enter the password again"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button
              type="button"
              className="text-gray-500"
              onClick={() => setShowConfirmPassword((v) => !v)}
            >
              {showConfirmPassword ? <BsEyeSlash /> : <BsEye />}
            </button>
          </div>
        </div>

        {/* Role */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-[#000000]">Role</label>
          <select
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-500 text-[#A1A1A1]"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="Admin">Admin</option>
            <option value="Analyst">Analyst</option>
            <option value="Client">Client</option>
          </select>
        </div>
      </div>
    </Modal>
  );
}
