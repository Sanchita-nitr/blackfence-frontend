import InfoTooltip from "./InfoTooltip";

const HeaderWithTooltip = ({ title, tooltip }) => {
  return (
    <div className="flex items-center gap-1">
      <span>{title}</span>
      {tooltip && <InfoTooltip message={tooltip} />}
    </div>
  );
};

export default HeaderWithTooltip;
