import { useMemo, useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import Button from "../components/ui/Button";
import SearchInput from "../components/ui/SearchInput";
import TableWrapper from "../components/ui/TableWrapper";
import UserTable from "../user/UserTable";
import { userDetailsApi } from "../../../../Store/UserManagement/UserManageSlice";
import FilterIcon from "../../../../assets/Filter.svg";
import { ChevronLeft, ChevronRight } from "lucide-react";
import UserFilterModal from "../components/ui/UserFilterModal";
import AddUserModal from "../components/ui/AddNewUser";

export default function UserManagement() {
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [total, setTotal] = useState(0);

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  // API-side filters
  const [apiFilters, setApiFilters] = useState({
    role: "", // string
    active_status: null, // boolean | null
    created_from: "", // ISO or ""
    created_to: "", // ISO or ""
  });

  // SORT: server-side sort fields
  // sortBy: one of "created_on","user_name","role","active_status","last_login" or ""
  // sortOrder: -1 (desc), 1 (asc) or null
  const [sortBy, setSortBy] = useState("created_on");
  const [sortOrder, setSortOrder] = useState(-1);

  // reset to page 1 when search or filters or sorting change
  useEffect(() => {
    setPage(1);
  }, [search, apiFilters, sortBy, sortOrder]);

  // Fetch users
  useEffect(() => {
    const payload = {
      search: search || "",
      role: apiFilters.role || "",
      active_status:
        apiFilters.active_status === null
          ? undefined
          : apiFilters.active_status,
      onboarding: undefined, // not used yet, can add later

      sort_by: sortBy || "created_on",
      sort_order: typeof sortOrder === "number" ? sortOrder : -1,

      skip: (page - 1) * limit,
      limit,

      created_from: apiFilters.created_from || undefined,
      created_to: apiFilters.created_to || undefined,
    };

    setLoading(true);

    dispatch(userDetailsApi(payload))
      .unwrap()
      .then((res) => {
        const result = res?.data?.result || {};
        const items = result.items || [];
        const pagination = result.pagination || {};

        setUsers(items);
        if (typeof pagination.total === "number") {
          setTotal(pagination.total);
        } else {
          setTotal(items.length);
        }
      })
      .catch((err) => {
        console.error("User fetch failed:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [dispatch, search, page, limit, apiFilters, reloadKey, sortBy, sortOrder]);

  // local extra search filter (optional)
  const filteredData = useMemo(() => {
    if (!search.trim()) return users;
    const q = search.toLowerCase();
    return users.filter(
      (r) =>
        r.user_name?.toLowerCase().includes(q) ||
        r.role?.toLowerCase().includes(q)
    );
  }, [search, users]);

  const start = total > 0 ? (page - 1) * limit + 1 : 0;
  const end = total > 0 ? Math.min(page * limit, total) : 0;

  const handlePageChange = (newPage) => {
    if (newPage < 1) return;
    const maxPage = Math.max(1, Math.ceil(total / limit));
    if (newPage > maxPage) return;
    setPage(newPage);
  };

  // modalFilters for UI
  const modalFilters = {
    detectionDate: apiFilters.created_from
      ? apiFilters.created_from.slice(0, 10)
      : "",
    exfiltrationDate: apiFilters.created_to
      ? apiFilters.created_to.slice(0, 10)
      : "",
    roles: apiFilters.role ? [apiFilters.role] : [],
    status:
      apiFilters.active_status === true
        ? ["ACTIVE"]
        : apiFilters.active_status === false
        ? ["INACTIVE"]
        : [],
  };

  // Called by UserTable when header clicked. Cycles: desc -> asc -> none
  const handleSortChangeFromTable = (colId) => {
    // allowed columns mapping — ensure only valid fields are used
    const allowed = new Set([
      "created_on",
      "user_name",
      "role",
      "active_status",
      "last_login",
    ]);
    if (!allowed.has(colId)) return;

    if (sortBy !== colId) {
      // new column selected -> default to desc
      setSortBy(colId);
      setSortOrder(-1);
    } else {
      // same column -> toggle
      if (sortOrder === -1) setSortOrder(1);
      else if (sortOrder === 1) {
        // clear sorting -> revert to default sorting (created_on desc)
        setSortBy("");
        setSortOrder(null);
      } else {
        // any other -> set to desc
        setSortOrder(-1);
      }
    }
  };

  return (
    <div className="bg-gray-50 p-8">
      <div className="max-w-[1500px] mx-auto">
        <TableWrapper
          title="User Management"
          actions={
            <div className="flex items-center gap-3">
              <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Search by Keywords"
              />

              {/* Filter button */}
              <button type="button" onClick={() => setIsFilterOpen(true)}>
                <img src={FilterIcon} alt="Filter" />
              </button>

              <Button
                onClick={() => setIsAddOpen(true)}
                className="whitespace-nowrap"
              >
                + Add New User
              </Button>

              {/* Pagination */}
              <div className="ml-4 flex items-center gap-3">
                <span className="text-sm text-[#515151]">
                  {total > 0 ? `${start}–${end} of ${total}` : "0 results"}
                </span>

                <div className="flex items-center">
                  <button
                    onClick={() => handlePageChange(page - 1)}
                    disabled={page === 1}
                    className="p-1.5 rounded-md hover:bg-gray-50 text-gray-600 disabled:opacity-50"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={() => handlePageChange(page + 1)}
                    disabled={end >= total}
                    className="p-1.5 rounded-md hover:bg-gray-50 text-gray-600 ml-1 disabled:opacity-50"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          }
        >
          {loading ? (
            <div className="py-10 text-center">Loading users...</div>
          ) : (
            <UserTable
              data={filteredData}
              // pass current sorting to table so it can render arrows correctly
              serverSorting={{ sortBy, sortOrder }}
              onRequestSort={handleSortChangeFromTable}
            />
          )}
        </TableWrapper>
      </div>

      {/* Filter Modal */}
      <UserFilterModal
        open={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        initialFilters={modalFilters}
        onApply={(modalValues) => {
          // modalValues = { detectionDate, exfiltrationDate, roles[], status[] }

          const role = modalValues.roles?.[0] || "";

          let active_status = null;
          if (modalValues.status?.length === 1) {
            if (modalValues.status[0] === "ACTIVE") active_status = true;
            else if (modalValues.status[0] === "INACTIVE")
              active_status = false;
          }

          const created_from = modalValues.detectionDate
            ? new Date(modalValues.detectionDate).toISOString()
            : "";

          const created_to = modalValues.exfiltrationDate
            ? new Date(modalValues.exfiltrationDate).toISOString()
            : "";

          setApiFilters({
            role,
            active_status,
            created_from,
            created_to,
          });
        }}
      />

      {/* Add User Modal */}
      <AddUserModal
        open={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSuccess={() => {
          // trigger refetch
          setReloadKey((k) => k + 1);
          setPage(1);
        }}
      />
    </div>
  );
}
