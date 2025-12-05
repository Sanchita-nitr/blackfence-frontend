import React from "react";

const TablePage = ({ headerId, title, columns, rows, footerPage }) => {
  return (
    <div className="page w-[794px] h-[1123px] bg-white mx-auto border shadow-md flex flex-col mb-10">
      <div className="ml-8">
        <span className="w-8 h-8 inline-block bg-[#456CA5] rounded-sm" />
      </div>

      <div className="absolute right-12 h-[1121px] w-[18px] bg-[#456CA5]" />

      <div className="flex-1 p-8">
        <h2 className="font-semibold text-[#0D0D0D] text-2xl mb-4">{title}</h2>

        <div className="border rounded-lg overflow-hidden bg-white shadow-sm text-xs">
          <table className="w-full border-collapse">
            <thead className="bg-[#FAFAFA]">
              <tr>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className="text-left font-medium px-3 py-2 border-b border-[#FAFAFA] text-[#6B6B6B]"
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows && rows.length > 0 ? (
                rows.map((row, idx) => (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className="px-3 py-2 border-b border-gray-100 align-top text-[#000000]"
                      >
                        {col.render
                          ? col.render(row[col.key], row)
                          : row[col.key]}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="text-center py-4 text-[#6B6B6B]"
                  >
                    No data found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* footer */}
      <div className="flex justify-between items-center text-[10px] px-8 py-4">
        <span className="text-[#515151] text-sm font-medium">Confidential</span>
        <span className="text-[#282828] text-lg font-semibold">
          Page: {footerPage.toString().padStart(2, "0")}
        </span>
      </div>
    </div>
  );
};

export default TablePage;
