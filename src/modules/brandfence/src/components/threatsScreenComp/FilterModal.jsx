import { useEffect, useState } from "react";
import { VITE_REACT_URL } from "../../../../../../config";

export default function FilterModal({
  isOpen,
  onClose,
  apiUrl = VITE_REACT_URL + "brandfence/api/v1/threats-data/get-threats-filters",
  initialSelected = {},
  onApply,
}) {
  const [options, setOptions] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(initialSelected || {});

  // When modal opens, fetch filter options
  useEffect(() => {
    if (!isOpen) return;

    let mounted = true;
    setLoading(true);
    setError(null);

    fetch(apiUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then(async (res) => {
        if (!res.ok) {
          const text = await res.text().catch(() => "");
          throw new Error(
            `Filters API ${res.status}: ${text || res.statusText}`
          );
        }
        return res.json();
      })
      .then((resp) => {
        if (!mounted) return;
        const data = resp?.data || {};
        setOptions(data);
        const initial = initialSelected || {};
        const newSelected = {};
        Object.keys(data).forEach((k) => {
          newSelected[k] =
            Array.isArray(initial[k]) && initial[k].length > 0
              ? initial[k]
              : [];
        });
        setSelected(newSelected);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err.message || "Failed to load filters");
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [isOpen, apiUrl, JSON.stringify(initialSelected)]);

  // If initialSelected changes while modal closed & reopened, reflect it
  useEffect(() => {
    if (!isOpen) return;
    setSelected((prev) => {
      const copy = { ...prev };
      Object.keys(initialSelected || {}).forEach((k) => {
        copy[k] = Array.isArray(initialSelected[k]) ? initialSelected[k] : [];
      });
      return copy;
    });
  }, [initialSelected, isOpen]);

  // toggle a single checkbox
  function toggleOption(groupKey, value) {
    setSelected((prev) => {
      const prevArr = Array.isArray(prev[groupKey]) ? prev[groupKey] : [];
      const exists = prevArr.includes(value);
      return {
        ...prev,
        [groupKey]: exists
          ? prevArr.filter((v) => v !== value)
          : [...prevArr, value],
      };
    });
  }

  // select all in a group
  function selectAll(groupKey) {
    const opt = options[groupKey] || [];
    setSelected((prev) => ({ ...prev, [groupKey]: [...opt] }));
  }

  // clear group
  function clearGroup(groupKey) {
    setSelected((prev) => ({ ...prev, [groupKey]: [] }));
  }

  function clearAll() {
    const empty = {};
    Object.keys(options).forEach((k) => (empty[k] = []));
    setSelected(empty);
  }

  function handleApply() {
    const normalized = {};
    Object.keys(selected).forEach((k) => {
      const lower = k.toLowerCase();
      // map known typos / variations
      if (lower === "serverity") normalized["severity"] = selected[k];
      else normalized[lower] = selected[k];
    });

    // Keep date as-is (parent manages date if it exists)
    if (initialSelected && initialSelected.date)
      normalized.date = initialSelected.date;

    onApply && onApply(normalized);
    onClose && onClose();
  }

  if (!isOpen) return null;

  // basic modal markup — style to match your app
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black opacity-40"
        onClick={() => onClose && onClose()}
      />
      <div className="relative z-10 w-[720px] max-w-full bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-semibold">Filters</h3>
          <button
            onClick={() => onClose && onClose()}
            className="text-gray-500"
          >
            ✕
          </button>
        </div>

        {loading && (
          <div className="py-8 text-center text-sm text-gray-500">
            Loading filters…
          </div>
        )}
        {error && (
          <div className="py-4 text-sm text-red-600">Error: {error}</div>
        )}

        {!loading && !error && (
          <div className="space-y-4 max-h-[60vh] overflow-y-auto">
            {/* Render groups in a two-column style similar to screenshot blocks */}
            {Object.keys(options).length === 0 && (
              <div className="text-sm text-gray-500">
                No filter options returned.
              </div>
            )}

            {Object.entries(options).map(([groupKey, values]) => {
              // title formatting (e.g., platform -> Social Media Platform etc.)
              const title = (groupKey || "").replace(/_/g, " ");
              const selectedArr = Array.isArray(selected[groupKey])
                ? selected[groupKey]
                : [];

              return (
                <div key={groupKey} className="p-4 bg-[#f8f9fb] rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium">
                      {title.charAt(0).toUpperCase() + title.slice(1)}
                    </h4>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => selectAll(groupKey)}
                        className="text-sm text-blue-600 px-2 py-1 rounded"
                      >
                        Select all
                      </button>
                      <button
                        onClick={() => clearGroup(groupKey)}
                        className="text-sm text-gray-600 px-2 py-1 rounded"
                      >
                        Clear
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {Array.isArray(values) && values.length > 0 ? (
                      values.map((val) => {
                        const isChecked = selectedArr.includes(val);
                        return (
                          <label
                            key={val}
                            className={`flex items-center gap-2 px-3 py-2 rounded-md border ${
                              isChecked
                                ? "bg-[#eef2ff] border-[#c7d2fe]"
                                : "bg-white border-[#eee]"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleOption(groupKey, val)}
                            />
                            <span className="text-sm">{val}</span>
                          </label>
                        );
                      })
                    ) : (
                      <div className="text-sm text-gray-500">No options</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between">
          <button onClick={clearAll} className="text-sm text-gray-600">
            Clear All
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={() => onClose && onClose()}
              className="px-4 py-2 rounded border text-sm"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              className="px-4 py-2 rounded bg-blue-600 text-white text-sm"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
