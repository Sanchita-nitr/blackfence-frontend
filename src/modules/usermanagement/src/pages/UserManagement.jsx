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
import EmptyUsers from "../components/ui/EmptyUsers";

export default function UserManagement() {
  const dispatch = useDispatch();

  // UI / data state
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [apiSuccess, setApiSuccess] = useState(true);

  // pagination
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [total, setTotal] = useState(0);

  // modals & reload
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

  // SERVER sorting state
  const [sortBy, setSortBy] = useState("created_on");
  const [sortOrder, setSortOrder] = useState(-1);

  // reset to page 1 when search/filters/sorting change
  useEffect(() => {
    setPage(1);
  }, [search, apiFilters, sortBy, sortOrder]);

  // Fetch users from API
  useEffect(() => {
    const payload = {
      search: search || "",
      role: apiFilters.role || "",
      active_status:
        apiFilters.active_status === null
          ? undefined
          : apiFilters.active_status,
      onboarding: undefined,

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
        setApiSuccess(true); // API call succeeded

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
        setApiSuccess(false); // API call failed
        setUsers([]); // keep users empty to avoid crashes
        setTotal(0);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [dispatch, search, page, limit, apiFilters, reloadKey, sortBy, sortOrder]);

  // Optional frontend search filtering to keep UI snappy
  const filteredData = useMemo(() => {
    if (!search.trim()) return users;
    const q = search.toLowerCase();
    return users.filter(
      (r) =>
        r.user_name?.toLowerCase().includes(q) ||
        r.role?.toLowerCase().includes(q) ||
        r.name?.toLowerCase().includes(q)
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

  // Build modal initial filters (UI shape)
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

  // Helper: check if any filters/search applied (used to decide empty state)
  const noFiltersApplied =
    !search &&
    !apiFilters.role &&
    apiFilters.active_status === null &&
    !apiFilters.created_from &&
    !apiFilters.created_to;

  // Show EmptyUsers ONLY when:
  // - API succeeded
  // - No filters/search applied
  // - API returned 0 users (use users.length, not filteredData)
  const showEmptyUsers =
    !loading && apiSuccess && users.length === 0 && noFiltersApplied;

  // Table -> parent sort request handler (cycles: desc -> asc -> none)
  const handleSortChangeFromTable = (colId) => {
    const allowed = new Set([
      "created_on",
      "user_name",
      "role",
      "active_status",
      "last_login",
      "email",
    ]);
    if (!allowed.has(colId)) return;

    if (sortBy !== colId) {
      setSortBy(colId);
      setSortOrder(-1);
    } else {
      if (sortOrder === -1) setSortOrder(1);
      else if (sortOrder === 1) {
        setSortBy("");
        setSortOrder(null);
      } else {
        setSortOrder(-1);
      }
    }
  };

  return (
    <div className="bg-gray-50 p-8">
      <div className="max-w-[1500px] mx-auto">
        <TableWrapper
          title="User Management"
          // hide action bar when showing EmptyUsers
          actions={
            showEmptyUsers ? null : (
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
            )
          }
        >
          {loading ? (
            <div className="py-10 text-center">Loading users...</div>
          ) : showEmptyUsers ? (
            <EmptyUsers onAdd={() => setIsAddOpen(true)} />
          ) : !apiSuccess ? (
            // API failed: show an error message (don't show EmptyUsers)
            <div className="py-10 text-center text-red-500 text-sm">
              Failed to load users. Please try again.
            </div>
          ) : filteredData.length === 0 ? (
            <div className="py-10 text-center text-gray-500 text-sm">
              No data found
            </div>
          ) : (
            <UserTable
              data={filteredData}
              serverSorting={{ sortBy, sortOrder }}
              onRequestSort={handleSortChangeFromTable}
              onUpdated={() => setReloadKey((k) => k + 1)}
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
          // trigger refetch and reset to first page
          setReloadKey((k) => k + 1);
          setPage(1);
        }}
      />
    </div>
  );
}
