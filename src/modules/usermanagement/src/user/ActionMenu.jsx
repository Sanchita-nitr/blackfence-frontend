import { useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { BsEyeSlash, BsEye } from "react-icons/bs";
import { GoKey, GoPencil } from "react-icons/go";
import { HiDotsVertical } from "react-icons/hi";
import { PiClockCountdownLight, PiPencilSimpleLineLight } from "react-icons/pi";
import { RiDeleteBin5Line } from "react-icons/ri";
import Button from "../components/ui/Button";
import DropdownMenu from "../components/ui/DropdownMenu";
import Modal from "../components/ui/Modal";
import {
  deleteUserApi,
  editUserApi,
} from "../../../../Store/UserManagement/UserManageSlice";
import { useRef } from "react";

export default function ActionMenu({ user }) {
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

  const items = [
    {
      label: "Edit Role",
      icon: <GoPencil />,
      onClick: () => setOpenModal("edit"),
    },
    {
      label: "Activity Log",
      icon: <PiClockCountdownLight />,
      onClick: () => setOpenModal("activity"),
    },
    {
      label: "Reset Password",
      icon: <GoKey />,
      onClick: () => setOpenModal("reset"),
    },
    {
      label: user?.status === "Active" ? "Mark as Inactive" : "Mark as Active",
      icon: <PiPencilSimpleLineLight />,
      onClick: () => alert("toggle status"),
    },
    {
      label: "Delete User",
      icon: <RiDeleteBin5Line />,
      onClick: () => setOpenModal("delete"),
    },
  ];

  const columns = useMemo(
    () => [
      { id: "time", label: "Date and Time" },
      { id: "authority", label: "Authority" },
      { id: "activity", label: "Activity" },
    ],
    []
  );

  const handleSort = (colId) => {
    setLogSorting((prev) => {
      if (prev.id !== colId) return { id: colId, dir: "asc" };
      if (prev.dir === "asc") return { id: colId, dir: "desc" };
      return { id: "", dir: null };
    });
  };

  const arrowUI = (colId) => (
    <span className="flex flex-col items-center ml-1 select-none leading-none">
      <span
        className={`text-[10px] ${
          logSorting.id === colId && logSorting.dir === "asc"
            ? "opacity-100"
            : "opacity-30"
        }`}
      >
        ▲
      </span>
      <span
        className={`text-[10px] ${
          logSorting.id === colId && logSorting.dir === "desc"
            ? "opacity-100"
            : "opacity-30"
        }`}
      >
        ▼
      </span>
    </span>
  );

  const logData = user?.activityLog ?? [
    {
      time: "2025/09, 09 Am",
      authority: "Admin Name",
      activity: "Password changed by user",
    },
    {
      time: "2025/09, 09 Am",
      authority: "Admin Name",
      activity: "Reset Password notification sent",
    },
    {
      time: "2025/09, 09 Am",
      authority: "Admin Name",
      activity: "User status changed to Active",
    },
  ];

  const sortedData = useMemo(() => {
    if (!logSorting.dir) return logData;
    const col = logSorting.id;
    return [...logData].sort((a, b) => {
      const va = (a[col] ?? "").toString();
      const vb = (b[col] ?? "").toString();

      const aNum = Date.parse(va);
      const bNum = Date.parse(vb);
      if (!isNaN(aNum) && !isNaN(bNum)) {
        return logSorting.dir === "asc" ? aNum - bNum : bNum - aNum;
      }

      return logSorting.dir === "asc"
        ? va.localeCompare(vb)
        : vb.localeCompare(va);
    });
  }, [logData, logSorting]);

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
        alert("Role updated");
        setOpenModal(null);
      })
      .catch((err) => {
        console.error("Failed to update role", err);
        alert("Failed to update role");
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
      alert("Please enter a new password");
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
        alert("Password updated");
        setOpenModal(null);
      })
      .catch((err) => {
        console.error("Failed to update password", err);
        alert("Failed to update password");
      })
      .finally(() => {
        setIsUpdating(false);
      });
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
        alert("User deleted");
        setOpenModal(null);
      })
      .catch((err) => {
        console.error("Failed to delete user", err);
        alert("Failed to delete user");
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
            <Button className="w-full" onClick={handleUpdateRole}>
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

      {/* Activity Log Modal */}
      <Modal
        open={openModal === "activity"}
        onClose={() => setOpenModal(null)}
        title="Activity Log"
      >
        <div className="w-full overflow-x-auto ">
          <div className="grid grid-cols-3 text-sm font-medium text-gray-700 border-b pb-2">
            {columns.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => handleSort(col.id)}
                className="flex items-center gap-2 px-1 text-left cursor-pointer focus:outline-none"
                aria-label={`Sort by ${col.label}`}
              >
                <span>{col.label}</span>
                {arrowUI(col.id)}
              </button>
            ))}
          </div>

          <div className="divide-y mt-2 ">
            {sortedData.length === 0 ? (
              <div className="py-6 text-center text-sm text-gray-500">
                No activity yet.
              </div>
            ) : (
              sortedData.map((item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-3 text-sm text-gray-600 py-3 w-full"
                >
                  <div>{item.time}</div>
                  <div>{item.authority}</div>
                  <div>{item.activity}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </Modal>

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
