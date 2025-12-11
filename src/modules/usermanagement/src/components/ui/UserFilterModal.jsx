import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import { filterUserApi } from "../../../../../Store/UserManagement/UserManageSlice";

export default function UserFilterModal({
  open,
  onClose,
  initialFilters,
  onApply,
}) {
  const dispatch = useDispatch();

  const [filters, setFilters] = useState(
    initialFilters || {
      detectionDate: "",
      exfiltrationDate: "",
      roles: [],
      status: [],
    }
  );

  const [availableRoles, setAvailableRoles] = useState([]);
  const [availableStatus, setAvailableStatus] = useState([]);
  const [isOptionsLoading, setIsOptionsLoading] = useState(false);

  const today = new Date().toISOString().slice(0, 10);

  // sync with parent when modal opens
  useEffect(() => {
    if (open && initialFilters) {
      setFilters(initialFilters);
    }
  }, [open, initialFilters]);

  // fetch filter options when modal opens
  useEffect(() => {
    if (!open) return;

    setIsOptionsLoading(true);

    dispatch(filterUserApi())
      .unwrap()
      .then((res) => {
        const data = res?.data?.result || {};

        const roles = Array.isArray(data.roles)
          ? data.roles
          : Array.isArray(data.role)
          ? data.role
          : [];
        setAvailableRoles(roles);

        const rawStatus =
          Array.isArray(data.active_status) && data.active_status.length
            ? data.active_status
            : Array.isArray(data.status)
            ? data.status
            : [];

        const normalizedStatus = rawStatus.map((s) => {
          if (typeof s === "boolean") return s ? "ACTIVE" : "INACTIVE";
          return String(s).toUpperCase();
        });

        setAvailableStatus(normalizedStatus);
      })
      .catch((err) => {
        console.error("Failed to fetch filter options:", err);
      })
      .finally(() => {
        setIsOptionsLoading(false);
      });
  }, [dispatch, open]);

  const handleChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const toggleInArray = (list, value) =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  const toggleRole = (role) => {
    handleChange("roles", toggleInArray(filters.roles, role));
  };

  const toggleStatus = (statusValue) => {
    handleChange("status", toggleInArray(filters.status, statusValue));
  };

  const selectAllRoles = () => {
    const all = availableRoles;
    handleChange("roles", filters.roles.length === all.length ? [] : all);
  };

  const selectAllStatus = () => {
    const all = availableStatus;
    handleChange("status", filters.status.length === all.length ? [] : all);
  };

  const handleClearAll = () => {
    setFilters({
      detectionDate: "",
      exfiltrationDate: "",
      roles: [],
      status: [],
    });
  };

  const handleApply = () => {
    onApply(filters); // 👈 parent (UserManagement) will call userDetailsApi using these
    onClose();
  };

  const formatStatusLabel = (value) => {
    const upper = String(value).toUpperCase();
    if (upper === "ACTIVE") return "Active";
    if (upper === "INACTIVE") return "Inactive";
    return value;
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Filters"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={handleClearAll}>
            Clear all
          </Button>
          <Button onClick={handleApply} disabled={isOptionsLoading}>
            {isOptionsLoading ? "Loading..." : "Apply filters"}
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Date */}
        <section className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
          <h3 className="text-sm font-semibold mb-3">Date</h3>

          <div className="space-y-3">
            {/* Detection */}
            <div className="flex items-center gap-3 text-sm">
              <span className="w-28 text-gray-600">Detection</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 border border-gray-200">
                  <span className="text-lg">📅</span>
                  <input
                    type="date"
                    className="bg-transparent outline-none text-sm w-full"
                    value={filters.detectionDate || ""}
                    max={today}
                    onChange={(e) =>
                      handleChange("detectionDate", e.target.value)
                    }
                  />
                </div>
              </div>
            </div>

            {/* Exfiltration */}
            <div className="flex items-center gap-3 text-sm">
              <span className="w-28 text-gray-600">Exfiltration</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 border border-gray-200">
                  <span className="text-lg">📅</span>
                  <input
                    type="date"
                    className="bg-transparent outline-none text-sm w-full"
                    value={filters.exfiltrationDate || ""}
                    max={today}
                    onChange={(e) =>
                      handleChange("exfiltrationDate", e.target.value)
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Role */}
        <section className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold">Role</h3>
            {availableRoles.length > 0 && (
              <button
                type="button"
                onClick={selectAllRoles}
                className="text-xs font-medium text-blue-500 hover:text-blue-600"
              >
                {filters.roles.length === availableRoles.length
                  ? "Clear"
                  : "Select all"}
              </button>
            )}
          </div>

          {isOptionsLoading && availableRoles.length === 0 ? (
            <p className="text-xs text-gray-500">Loading roles…</p>
          ) : availableRoles.length === 0 ? (
            <p className="text-xs text-gray-400">No roles available</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {availableRoles.map((role) => {
                const checked = filters.roles.includes(role);
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => toggleRole(role)}
                    className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-sm ${
                      checked
                        ? "bg-blue-50 border-blue-400 text-blue-700"
                        : "bg-white border-gray-200 text-gray-700"
                    }`}
                  >
                    <span
                      className={`w-4 h-4 border rounded-sm flex items-center justify-center ${
                        checked
                          ? "bg-blue-500 border-blue-500 text-white"
                          : "border-gray-300"
                      }`}
                    >
                      {checked && "✓"}
                    </span>
                    <span>{role}</span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Status */}
        <section className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold">Status</h3>
            {availableStatus.length > 0 && (
              <button
                type="button"
                onClick={selectAllStatus}
                className="text-xs font-medium text-blue-500 hover:text-blue-600"
              >
                {filters.status.length === availableStatus.length
                  ? "Clear"
                  : "Select all"}
              </button>
            )}
          </div>

          {isOptionsLoading && availableStatus.length === 0 ? (
            <p className="text-xs text-gray-500">Loading status…</p>
          ) : availableStatus.length === 0 ? (
            <p className="text-xs text-gray-400">No status options available</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {availableStatus.map((statusValue) => {
                const checked = filters.status.includes(statusValue);
                const upper = String(statusValue).toUpperCase();
                const isActive = upper === "ACTIVE";
                const dotColor = isActive ? "bg-green-500" : "bg-gray-400";

                return (
                  <button
                    key={statusValue}
                    type="button"
                    onClick={() => toggleStatus(statusValue)}
                    className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-sm ${
                      checked
                        ? "bg-blue-50 border-blue-400 text-blue-700"
                        : "bg-white border-gray-200 text-gray-700"
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${dotColor}`} />
                    <span>{formatStatusLabel(statusValue)}</span>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </Modal>
  );
}
