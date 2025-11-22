import React, { useState, useEffect, useMemo } from "react";
import {
  Facebook,
  Twitter,
  Globe,
  Link,
  Send,
  AlertCircle,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { useTable, useSortBy, useGlobalFilter, useFilters } from "react-table";
import InfoTooltip from "../../../../core/components/InfoTip";
import { recentThreadsApi } from "../../../../Store/Brandfence/API/DashboardSlice.jsx";
import { useDispatch } from "react-redux";

// Safe value formatter — handles null, undefined, missing field
const formatValue = (value) => {
  if (value === null || value === undefined || value === "") {
    return <span style={{ color: "#9ca3af" }}>No Data</span>;
  }
  return value;
};

const getSourceIcon = (source) => {
  const iconProps = { size: 18 };
  const sourceLower = (source || "").toString().toLowerCase();

  switch (sourceLower) {
    case "facebook":
    case "fb":
      return <Facebook {...iconProps} style={{ color: "#1877f2" }} />;
    case "twitter":
    case "x":
      return <Twitter {...iconProps} style={{ color: "#1da1f2" }} />;
    case "web":
    case "website":
    case "globe":
      return <Globe {...iconProps} style={{ color: "#10b981" }} />;
    case "link":
    case "url":
      return <Link {...iconProps} style={{ color: "#6366f1" }} />;
    case "telegram":
      return <Send {...iconProps} style={{ color: "#0088cc" }} />;
    default:
      return <Globe {...iconProps} style={{ color: "#6b7280" }} />;
  }
};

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

const SourceCriticalThreats = () => {
  const [threats, setThreats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  const fetchRecentThreats = async () => {
    setLoading(true);
    setError(null);
    try {
      // no payload since original was a simple GET
      const result = await dispatch(recentThreadsApi()).unwrap();

      if (result.data.data) {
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

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable(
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
                            <span
                              style={{ opacity: column.isSorted ? 1 : 0.4 }}
                            >
                              {/* {column.isSorted
                                ? column.isSortedDesc
                                  ? <ArrowDown size={12} />
                                  : <ArrowUp size={12} />
                                : <ArrowUpDown size={12} />
                              } */}
                            </span>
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
