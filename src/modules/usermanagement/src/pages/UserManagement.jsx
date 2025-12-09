import { useMemo, useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import Button from "../components/ui/Button";
import SearchInput from "../components/ui/SearchInput";
import TableWrapper from "../components/ui/TableWrapper";
import UserTable from "../user/UserTable";
import { userDetailsApi } from "../../../../Store/UserManagement/UserManageSlice";

export default function UserManagement() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();

  // Fetch users
  useEffect(() => {
    const payload = {
      skip: 0,
      limit: 20,
      search: search || "",
    };

    setLoading(true);

    dispatch(userDetailsApi(payload))
      .unwrap()
      .then((res) => {
        // console.log(res.data.result.items);
        setUsers(res.data.result.items || []);
      })
      .catch((err) => {
        console.error("User fetch failed:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [dispatch, search]);

  const filteredData = useMemo(() => {
    if (!search.trim()) return users;
    const q = search.toLowerCase();
    return users.filter(
      (r) =>
        r.user_name?.toLowerCase().includes(q) ||
        r.user_name?.toLowerCase().includes(q) ||
        r.role?.toLowerCase().includes(q)
    );
  }, [search, users]);
  // console.log(filteredData);
  return (
    <div className="bg-gray-50 p-8">
      <div className="max-w-[1500px] mx-auto">
        <TableWrapper
          title="User Management"
          actions={
            <>
              <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Search by Keywords"
              />
              <Button
                onClick={() => alert("Open Add User modal (implement)")}
                className="whitespace-nowrap"
              >
                + Add New User
              </Button>
            </>
          }
        >
          {loading ? (
            <div className="py-10 text-center">Loading users...</div>
          ) : (
            <UserTable data={filteredData} />
          )}
        </TableWrapper>
      </div>
    </div>
  );
}
