import ThreatsItem from "../../components/threatsScreenComp/ThreatsItem";
import Pagination from "../../components/Pagination";

export default function ThreatList({
  currentThreats,
  currentPage,
  totalItems,
  itemsPerPage,
  setCurrentPage,
}) {
  return (
    <>
      {currentThreats.map((threat) => (
        <ThreatsItem
          key={threat.id}
          level={threat.level}
          icon={threat.icon}
          description="Unofficial Android app found on apkpure.com"
        />
      ))}
      <div className="sticky bottom-0 bg-[#F6F9FF] py-2 border rounded-lg">
        <Pagination
          currentPage={currentPage}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </>
  );
}
