// RightPanel/RightPanel.jsx
import { useEffect, useState, useRef } from "react";
import { useDispatch } from "react-redux";
import { selectedThreatsApi } from "../../../../../../Store/Brandfence/API/ThreatsSlice";

import Header from "./Header";
import Tabs from "./Tabs";
import DetailsView from "./Details/DetailsView";
import AISummaryView from "./AISummaryView";
import ExportModal from "../ExportModal";

export default function RightPanel({ selectedThreatId }) {
  const dispatch = useDispatch();

  const [detail, setDetail] = useState(null);
  const [activeTab, setActiveTab] = useState("details");
  const [modalOpen, setModalOpen] = useState(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => (mounted.current = false);
  }, []);

  // Load threat
  useEffect(() => {
    if (!selectedThreatId) {
      setDetail(null);
      return;
    }

    let canceled = false;

    dispatch(selectedThreatsApi({ threat_id: selectedThreatId }))
      .unwrap()
      .then((resp) => {
        if (!mounted.current || canceled) return;
        setDetail(resp?.data?.data ?? null);
      })
      .catch(() => !canceled && setDetail(null));

    return () => (canceled = true);
  }, [selectedThreatId, dispatch]);

  if (!detail)
    return (
      <div className="w-full bg-[#F8F9FC] p-6 rounded-lg shadow">
        <div className="text-sm text-gray-500 mt-6">Select a threat.</div>
      </div>
    );

  return (
    <div className="w-full bg-[#F8F9FC] p-6 rounded-lg shadow overflow-y-auto">
      <Header
        detail={detail}
        onExport={() => setModalOpen(true)}
      />

      <Tabs active={activeTab} onChange={setActiveTab} />

      {activeTab === "details" ? (
        <DetailsView detail={detail} />
      ) : (
        <AISummaryView />
      )}

      <ExportModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedIds={[selectedThreatId]}
      />
    </div>
  );
}
