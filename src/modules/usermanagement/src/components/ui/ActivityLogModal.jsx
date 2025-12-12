import { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import Modal from "./Modal";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { activityLogApi } from "../../../../../Store/UserManagement/UserManageSlice";

export default function ActivityLogModal({ open, onClose, userId }) {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [logData, setLogData] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [sort, setSort] = useState({ id: "", dir: null });

  // columns
  const columns = useMemo(
    () => [
      { id: "time", label: "Date and Time" },
      { id: "authority", label: "Authority" },
      { id: "activity", label: "Activity" },
    ],
    []
  );

  useEffect(() => {
    if (!open || !userId) return;

    const fetch = async () => {
      setLoading(true);
      try {
        const payload = {
          user_id: userId,
          skip: (page - 1) * limit,
          limit,
          sort_order: -1,
        };

        const res = await dispatch(activityLogApi(payload)).unwrap();
        // try to read result shape
        const result = res?.data?.result || res?.result || res?.data || {};
        const items = result.items || [];
        console.log(result, items);

        // normalize items to array
        const arr = Array.isArray(items) ? items : [];

        setLogData(arr);

        const pagination = result.pagination || {};
        setTotal(pagination.total ?? arr.length);
      } catch (err) {
        console.error("Failed to fetch activity log:", err);
        setLogData([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, [dispatch, open, userId, page, limit]);

  // sorting (client-side)
  const handleSort = (colId) => {
    setSort((prev) => {
      if (prev.id !== colId) return { id: colId, dir: "asc" };
      if (prev.dir === "asc") return { id: colId, dir: "desc" };
      return { id: "", dir: null };
    });
  };

  const sortedData = useMemo(() => {
    if (!sort.dir) return logData;
    const col = sort.id;
    return [...logData].sort((a, b) => {
      const va = (a[col] ?? "").toString();
      const vb = (b[col] ?? "").toString();

      const aNum = Date.parse(va);
      const bNum = Date.parse(vb);
      if (!isNaN(aNum) && !isNaN(bNum)) {
        return sort.dir === "asc" ? aNum - bNum : bNum - aNum;
      }

      return sort.dir === "asc" ? va.localeCompare(vb) : vb.localeCompare(va);
    });
  }, [logData, sort]);

  const start = total > 0 ? (page - 1) * limit + 1 : 0;
  const end = total > 0 ? Math.min(page * limit, total) : 0;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Activity Log"
      footer={
        <div className="flex items-center justify-between w-full">
          <div className="text-sm text-gray-600">
            {total > 0 ? `${start}–${end} of ${total}` : "0 results"}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1 || loading}
              className="p-1.5 rounded-md hover:bg-gray-50 text-gray-600 disabled:opacity-50"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={end >= total || loading}
              className="p-1.5 rounded-md hover:bg-gray-50 text-gray-600 disabled:opacity-50"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      }
    >
      <div className="w-full overflow-x-auto">
        <div className="grid grid-cols-3 text-sm font-medium text-[#6B6B6B] border-b border-[#E5E7EB] pb-2">
          {columns.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => handleSort(col.id)}
              className="flex items-center gap-2 px-1 py-3 text-left cursor-pointer focus:outline-none bg-[#FAFAFA]"
              aria-label={`Sort by ${col.label}`}
            >
              <span>{col.label}</span>
              {/* <span className="flex flex-col items-center ml-1 select-none leading-none">
                <span
                  className={`text-[10px] ${
                    sort.id === col.id && sort.dir === "asc"
                      ? "opacity-100"
                      : "opacity-30"
                  }`}
                >
                  ▲
                </span>
                <span
                  className={`text-[10px] ${
                    sort.id === col.id && sort.dir === "desc"
                      ? "opacity-100"
                      : "opacity-30"
                  }`}
                >
                  ▼
                </span>
              </span> */}
            </button>
          ))}
        </div>

        <div className="divide-y mt-2">
          {loading ? (
            <div className="py-6 text-center text-sm text-gray-500">
              Loading activity...
            </div>
          ) : sortedData.length === 0 ? (
            <div className="py-6 text-center text-sm text-gray-500">
              No activity yet.
            </div>
          ) : (
            sortedData.map((item, idx) => (
              <div
                key={idx}
                className="grid grid-cols-3 text-sm text-[#000000] py-3 w-full"
              >
                <div>{item.date_time || "N/A"}</div>
                <div>{item.authority || "N/A"}</div>
                <div>{item.activity || "N/A"}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </Modal>
  );
}
