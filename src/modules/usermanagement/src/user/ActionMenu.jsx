import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { BsEyeSlash, BsEye } from "react-icons/bs";
import { GoKey, GoPencil } from "react-icons/go";
import { HiDotsVertical } from "react-icons/hi";
import { PiPencilSimpleLineLight } from "react-icons/pi";
import { RiDeleteBin5Line } from "react-icons/ri";
import Button from "../components/ui/Button";
import DropdownMenu from "../components/ui/DropdownMenu";
import Modal from "../components/ui/Modal";
import ActivityLogModal from "../components/ui/ActivityLogModal";
import {
  deleteUserApi,
  editUserApi,
} from "../../../../Store/UserManagement/UserManageSlice";
import { toast } from "react-toastify";

/* =======================
   ROLE CONSTANTS
======================= */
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

export default function ActionMenu({ user, onUpdated }) {
  const dispatch = useDispatch();

  const [openModal, setOpenModal] = useState(null);

  /* =======================
     ROLE STATE
  ======================= */
  const [role, setRole] = useState(user?.role || "");

  /* =======================
     RESET PASSWORD STATE
  ======================= */
  const passwordRef = useRef(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  /* =======================
     DELETE STATE
  ======================= */
  const [isDeleting, setIsDeleting] = useState(false);

  /* =======================
     TOGGLE ACTIVE STATE
  ======================= */
  const [isToggling, setIsToggling] = useState(false);

  const currentlyActive =
    user?.active_status === true ||
    String(user?.status).toLowerCase() === "active";

  const toggleLabel = currentlyActive ? "Mark as Inactive" : "Mark as Active";

  /* =======================
     DROPDOWN ITEMS
  ======================= */
  const items = [
    {
      label: "Edit Role",
      icon: <GoPencil />,
      onClick: () => setOpenModal("edit"),
    },
    {
      label: "Activity Log",
      icon: <PiPencilSimpleLineLight />,
      onClick: () => setOpenModal("activity"),
    },
    {
      label: "Reset Password",
      icon: <GoKey />,
      onClick: () => setOpenModal("reset"),
    },
    {
      label: toggleLabel,
      icon: <PiPencilSimpleLineLight />,
      onClick: () => handleToggleActive(),
    },
    {
      label: "Delete User",
      icon: <RiDeleteBin5Line />,
      onClick: () => setOpenModal("delete"),
    },
  ];

  /* =======================
     UPDATE ROLE
  ======================= */
  const handleUpdateRole = () => {
    if (!user?.id) return;

    dispatch(
      editUserApi({
        user_id: user.id,
        role,
      })
    )
      .unwrap()
      .then(() => {
        toast.success("Role updated successfully");
        setOpenModal(null);
        onUpdated?.();
      })
      .catch((err) => {
        console.error("Failed to update role", err);
        toast.error("Failed to update role");
      });
  };

  /* =======================
     RESET PASSWORD
  ======================= */
  const handleResetPassword = () => {
    const password = passwordRef.current?.value;

    if (!user?.id) return;

    if (!password || password === "*************") {
      toast.error("Please enter a new password");
      return;
    }

    setIsUpdating(true);

    dispatch(
      editUserApi({
        user_id: user.id,
        password,
      })
    )
      .unwrap()
      .then(() => {
        toast.success("Password updated successfully");
        setOpenModal(null);
        onUpdated?.();
      })
      .catch((err) => {
        console.error("Failed to update password", err);
        toast.error("Failed to update password");
      })
      .finally(() => {
        setIsUpdating(false);
      });
  };

  /* =======================
     TOGGLE ACTIVE STATUS
  ======================= */
  const handleToggleActive = async () => {
    if (!user?.id) return;

    const newActiveState = !currentlyActive;
    setIsToggling(true);

    try {
      await dispatch(
        editUserApi({
          user_id: user.id,
          active_status: newActiveState,
        })
      ).unwrap();

      toast.success(`User marked as ${newActiveState ? "Active" : "Inactive"}`);
      setOpenModal(null);
      onUpdated?.();
    } catch (err) {
      console.error("Failed to toggle active status", err);
      toast.error("Failed to update status");
    } finally {
      setIsToggling(false);
    }
  };

  /* =======================
     DELETE USER
  ======================= */
  const handleDeleteUser = () => {
    if (!user?.id) return;

    setIsDeleting(true);

    dispatch(
      deleteUserApi({
        user_id: user.id,
      })
    )
      .unwrap()
      .then(() => {
        toast.success("User deleted successfully");
        setOpenModal(null);
        onUpdated?.();
      })
      .catch((err) => {
        console.error("Failed to delete user", err);
        toast.error("Failed to delete user");
      })
      .finally(() => {
        setIsDeleting(false);
      });
  };

  return (
    <>
      <DropdownMenu
        anchor={
          <div className="p-2 hover:bg-gray-100 rounded-full cursor-pointer">
            <HiDotsVertical />
          </div>
        }
        items={items}
        align="right"
      />

      {/* =======================
          EDIT ROLE MODAL
      ======================= */}
      <Modal
        open={openModal === "edit"}
        onClose={() => setOpenModal(null)}
        title="Edit Role"
        footer={
          <div className="flex justify-center">
            <Button onClick={handleUpdateRole}>Update Role</Button>
          </div>
        }
      >
        <select
          className="w-full border rounded-lg p-2"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          {USER_ROLES.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </Modal>

      {/* =======================
          ACTIVITY LOG MODAL
      ======================= */}
      <ActivityLogModal
        open={openModal === "activity"}
        onClose={() => setOpenModal(null)}
        userId={user?.id}
      />

      {/* =======================
          RESET PASSWORD MODAL
      ======================= */}
      <Modal
        open={openModal === "reset"}
        onClose={() => setOpenModal(null)}
        title="Reset Password"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setOpenModal(null)}>
              Cancel
            </Button>
            <Button onClick={handleResetPassword} disabled={isUpdating}>
              {isUpdating ? "Updating..." : "Update"}
            </Button>
          </div>
        }
      >
        <div className="flex items-center gap-2 border p-2 rounded-lg">
          <input
            ref={passwordRef}
            className="w-full outline-none"
            type={showPassword ? "text" : "password"}
            defaultValue="*************"
            onFocus={(e) => {
              if (e.target.value === "*************") {
                e.target.value = "";
              }
            }}
            placeholder="Enter new password"
          />
          <button type="button" onClick={() => setShowPassword((v) => !v)}>
            {showPassword ? <BsEye /> : <BsEyeSlash />}
          </button>
        </div>
      </Modal>

      {/* =======================
          DELETE USER MODAL
      ======================= */}
      <Modal
        open={openModal === "delete"}
        onClose={() => setOpenModal(null)}
        title="Delete User"
        footer={
          <div className="w-full flex justify-center">
            <Button
              variant="danger"
              onClick={handleDeleteUser}
              disabled={isDeleting}
              className="w-full"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </div>
        }
      >
        <p>Are you sure you want to delete this user?</p>
      </Modal>
    </>
  );
}
