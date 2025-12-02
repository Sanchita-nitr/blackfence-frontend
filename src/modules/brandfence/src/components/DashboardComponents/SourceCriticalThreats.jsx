import React, { useState, useEffect, useMemo } from "react";
import {
  Facebook,
  Globe,
  Link,
  Send,
  AlertCircle,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { useTable, useSortBy, useGlobalFilter, useFilters } from "react-table";
import InfoTooltip from "../../../../../core/components/InfoTip";
import { recentThreadsApi } from "../../../../../Store/Brandfence/API/DashboardSlice.jsx";
import { useDispatch } from "react-redux";

// ────────────────────── Custom X (Twitter) & YouTube Icons ──────────────────────
const XIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const YouTubeIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    style={{ color: "#FF0000" }}
  >
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.75 15.02l0-6.04 5.5 3.02-5.5 3.02z" />
  </svg>
);

// ────────────────────── Safe Value Formatter ──────────────────────
const formatValue = (value) => {
  if (value === null || value === undefined || value === "") {
    return <span style={{ color: "#9ca3af" }}>No Data</span>;
  }
  return value;
};

// ────────────────────── Updated Source Icon Logic ──────────────────────
const getSourceIcon = (source) => {
  const size = 18;
  const sourceLower = (source || "").toString().toLowerCase().trim();

  if (sourceLower.includes("youtube") || sourceLower === "yt") {
    return <YouTubeIcon size={size} />;
  }
  if (sourceLower.includes("x") || sourceLower.includes("twitter")) {
    return <XIcon size={size} />;
  }

  switch (sourceLower) {
    case "facebook":
    case "fb":
      return <Facebook size={size} style={{ color: "#1877f2" }} />;
    case "web":
    case "website":
    case "globe":
      return <Globe size={size} style={{ color: "#10b981" }} />;
    case "link":
    case "url":
      return <Link size={size} style={{ color: "#6366f1" }} />;
    case "telegram":
      return <Send size={size} style={{ color: "#0088cc" }} />;
    default:
      return <Globe size={size} style={{ color: "#6b7280" }} />;
  }
};

// ────────────────────── Severity & Status Styles ──────────────────────
const getSeverityStyle = (severity) => {
  const s = (severity || "").toString().toLowerCase();
  switch (s) {
    case "critical":
      return { bg: "#fee2e2", color: "#dc2626", text: "Critical" };
    case "high":
      return { bg: "#fed7aa", color: "#ea580c", text: "High" };
    case "medium":
      return { bg: "#fef3c7", color: "#d97706", text: "Medium" };
    case "low":
      return { bg: "#dcfce7", color: "#16a34a", text: "Low" };
    default:
      return { bg: "#f3f4f6", color: "#6b7280", text: "No Data" };
  }
};

const getStatusStyle = (status) => {
  const s = (status || "").toString().toLowerCase();
  switch (s) {
    case "active":
      return { bg: "#dbeafe", color: "#2563eb", text: "Active" };
    case "takedown requested":
      return { bg: "#fef3c7", color: "#d97706", text: "Takedown Requested" };
    case "successful takedown":
      return { bg: "#dcfce7", color: "#16a34a", text: "Successful Takedown" };
    default:
      return { bg: "#f3f4f6", color: "#6b7280", text: "No Data" };
  }
};

// ────────────────────── Main Component ──────────────────────
const SourceCriticalThreats = () => {
  const [threats, setThreats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  const fetchRecentThreats = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await dispatch(recentThreadsApi()).unwrap();

      if (result.data?.data) {
        setThreats(result.data.data);
      } else {
        throw new Error(result.message || "Failed to fetch threats");
      }
    } catch (err) {
      console.error("Error fetching threats:", err);
      setError(err?.message || "Failed to fetch threats");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecentThreats();
  }, [dispatch]);

  const columns = useMemo(
    () => [
      {
        Header: "Source",
        accessor: "source",
        Cell: ({ row }) => {
          const value = row.original.source;
          return value ? (
            <div style={{ display: "flex", justifyContent: "flex-start" }}>
              {getSourceIcon(value)}
            </div>
          ) : (
            <span style={{ color: "#9ca3af" }}>No Data</span>
          );
        },
      },
      {
        Header: "Title",
        accessor: "title",
        Cell: ({ row }) => formatValue(row.original.title),
      },
      {
        Header: "Date Added",
        accessor: "dateAdded",
        Cell: ({ row }) => formatValue(row.original.dateAdded),
      },
      {
        Header: "Type",
        accessor: "type",
        Cell: ({ row }) => formatValue(row.original.type),
      },
      {
        Header: "Severity",
        accessor: "severity",
        Cell: ({ row }) => {
          const value = row.original.severity;
          if (!value) return <span style={{ color: "#9ca3af" }}>No Data</span>;
          const style = getSeverityStyle(value);
          return (
            <span
              style={{
                padding: "4px 12px",
                borderRadius: "12px",
                fontSize: "12px",
                fontWeight: 500,
                backgroundColor: style.bg,
                color: style.color,
                display: "inline-block",
              }}
            >
              {style.text}
            </span>
          );
        },
      },
      {
        Header: "Takedown Status",
        accessor: "takedownStatus",
        Cell: ({ row }) => {
          const value = row.original.takedownStatus;
          if (!value) return <span style={{ color: "#9ca3af" }}>No Data</span>;
          const style = getStatusStyle(value);
          return (
            <span
              style={{
                padding: "4px 12px",
                borderRadius: "12px",
                fontSize: "12px",
                fontWeight: 500,
                backgroundColor: style.bg,
                color: style.color,
                display: "inline-block",
              }}
            >
              {style.text}
            </span>
          );
        },
      },
    ],
    []
  );

  const data = useMemo(() => threats, [threats]);

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
  } = useTable(
    {
      columns,
      data,
      initialState: { sortBy: [{ id: "dateAdded", desc: true }] },
    },
    useFilters,
    useGlobalFilter,
    useSortBy
  );

  return (
    <div
      style={{
        backgroundColor: "#f9fafb",
        padding: "0px",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <div style={{ margin: "0 auto" }}>
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "8px",
            padding: "24px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "16px",
            }}
          >
            <h2
              style={{
                margin: 0,
                fontSize: "18px",
                fontWeight: 600,
                color: "#1f2937",
              }}
            >
              Recent Threats
            </h2>
            <InfoTooltip text="Quick view of your organisation's most urgent and critical data leaks." />
          </div>

          {error && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px",
                backgroundColor: "#fee2e2",
                borderRadius: "6px",
                marginBottom: "16px",
              }}
            >
              <AlertCircle size={18} color="#dc2626" />
              <span style={{ fontSize: "13px", color: "#dc2626" }}>
                Error: {error}
              </span>
            </div>
          )}

          {loading ? (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "60px",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  border: "4px solid #e5e7eb",
                  borderTop: "4px solid #3b82f6",
                  borderRadius: "50%",
                  animation: "spin 1s linear infinite",
                }}
              ></div>
            </div>
          ) : (
            <div style={{ overflowX: "auto", marginTop: "8px" }}>
              <table
                {...getTableProps()}
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "13px",
                }}
              >
                <thead>
                  {headerGroups.map((headerGroup) => (
                    <tr
                      {...headerGroup.getHeaderGroupProps()}
                      style={{ borderBottom: "1px solid #e5e7eb" }}
                    >
                      {headerGroup.headers.map((column) => (
                        <th
                          {...column.getHeaderProps(
                            column.getSortByToggleProps()
                          )}
                          style={{
                            padding: "12px 16px",
                            textAlign: "left",
                            fontWeight: 500,
                            color: "#6b7280",
                            fontSize: "12px",
                            userSelect: "none",
                            cursor: "pointer",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                            }}
                          >
                            {column.render("Header")}
                            {/* <span style={{ opacity: column.isSorted ? 1 : 0.4 }}>
                              {column.isSorted ? (
                                column.isSortedDesc ? (
                                  <ArrowDown size={12} />
                                ) : (
                                  <ArrowUp size={12} />
                                )
                              ) : (
                                <ArrowUpDown size={12} />
                              )}
                            </span> */}
                          </div>
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody {...getTableBodyProps()}>
                  {rows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={columns.length}
                        style={{
                          padding: "32px",
                          textAlign: "center",
                          color: "#6b7280",
                          fontSize: "14px",
                        }}
                      >
                        No threats found
                      </td>
                    </tr>
                  ) : (
                    rows.map((row) => {
                      prepareRow(row);
                      return (
                        <tr
                          {...row.getRowProps()}
                          style={{ borderBottom: "1px solid #f3f4f6" }}
                        >
                          {row.cells.map((cell) => (
                            <td
                              {...cell.getCellProps()}
                              style={{
                                padding: "12px 16px",
                                verticalAlign: "middle",
                              }}
                            >
                              {cell.render("Cell")}
                            </td>
                          ))}
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
    </div>

      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default SourceCriticalThreats;