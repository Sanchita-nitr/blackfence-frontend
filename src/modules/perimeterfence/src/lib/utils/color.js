export const RiskColors = {
  Critical: 'bg-[#FDEDED] text-[#D32F2F] rouded-md',
  High: 'bg-[#FBE8E8] text-[#661E1C]',
  Medium: 'bg-[#FCF395] text-[#774614]',
  Low: 'bg-[#D8FADE] text-[#096F1C]',
  Informational: 'bg-[#E3F2FD] text-[#1976D2] w-[100px]',
  Info: 'bg-[#E3F2FD] text-[#1976D2]',
  Moderate: 'bg-[#FFF7E6] text-[#B26A00]',
};

export const ThreatTypeColors = {
  EASM: 'bg-[#FDF3FF] text-[#9901B3]',
  BREACH: 'bg-[#F0FCFF] text-[#017E9D]',
};

export const getColorClass = (type, isThreat = false) => {
  if (isThreat) return ThreatTypeColors[type] || '';
  return RiskColors[type] || '';
};
