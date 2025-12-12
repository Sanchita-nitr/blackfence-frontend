import { useMemo, useRef, useState } from "react";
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

export default function ActionMenu({ user, onUpdated }) {
  const dispatch = useDispatch();

  const [openModal, setOpenModal] = useState(null);
  const [logSorting, setLogSorting] = useState({ id: "", dir: null });

  // local state for selected role
  const [role, setRole] = useState(user?.role || "");

  // reset password state
  const passwordRef = useRef(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  // delete state
  const [isDeleting, setIsDeleting] = useState(false);

  // toggle active/inactive state
  const [isToggling, setIsToggling] = useState(false);

  // compute label for toggle item
  const currentlyActive =
    user?.active_status === true ||
    String(user?.status).toLowerCase() === "active";
  const toggleLabel = currentlyActive ? "Mark as Inactive" : "Mark as Active";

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

  // handler for updating role
  const handleUpdateRole = () => {
    if (!user?.id) {
      console.error("User id missing");
      return;
    }

    dispatch(
      editUserApi({
        user_id: user.id,
        role,
      })
    )
      .unwrap()
      .then(() => {
        toast.success("Role updated");
        setOpenModal(null);
        onUpdated?.();
      })
      .catch((err) => {
        console.error("Failed to update role", err);
        toast.error("Failed to update role");
      });
  };

  // handler for reset password
  const handleResetPassword = () => {
    const password = passwordRef.current?.value;

    if (!user?.id) {
      console.error("User id missing");
      return;
    }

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
        toast.success("Password updated");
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

  // handler for mark active/inactive
  const handleToggleActive = async () => {
    if (!user?.id) {
      console.error("User id missing");
      return;
    }

    // determine current state and flip
    const currentlyActiveLocal =
      user?.active_status === true ||
      String(user?.status).toLowerCase() === "active";
    const newActiveState = !currentlyActiveLocal;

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

  // handler for delete user
  const handleDeleteUser = () => {
    if (!user?.id) {
      console.error("User id missing");
      return;
    }

    setIsDeleting(true);

    dispatch(
      deleteUserApi({
        user_id: user.id,
      })
    )
      .unwrap()
      .then(() => {
        toast.success("User deleted");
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

      {/* Edit Role Modal */}
      <Modal
        open={openModal === "edit"}
        onClose={() => setOpenModal(null)}
        title="Edit Role"
        footer={
          <div className="flex items-center justify-center gap-2 ">
            <Button className="" onClick={handleUpdateRole}>
              Update Role
            </Button>
          </div>
        }
      >
        <select
          className="w-full border rounded-lg p-2"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="Admin">Admin</option>
          <option value="Analyst">Analyst</option>
          <option value="Client">Client</option>
        </select>
      </Modal>

      {/* Activity Log Modal (new component) */}
      <ActivityLogModal
        open={openModal === "activity"}
        onClose={() => setOpenModal(null)}
        userId={user?.id}
      />

      {/* Reset Password Modal */}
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
            className="w-full border-none outline-none"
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

      {/* Delete Modal */}
      <Modal
        open={openModal === "delete"}
        onClose={() => setOpenModal(null)}
        title="Delete User"
        footer={
          <div className="w-full flex justify-center gap-2">
            <Button
              className="w-full"
              variant="danger"
              onClick={handleDeleteUser}
              disabled={isDeleting}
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
