import { getAqiInfo } from "@/utils/weatherHelpers";

interface AqiBadgeProps {
  aqi: number;
}

const AqiBadge = ({ aqi }: AqiBadgeProps) => {
  const { label } = getAqiInfo(aqi);

  let styles = "";
  if (aqi <= 20)
    styles = "bg-emerald-950/60 text-emerald-400 border-emerald-900/50";
  else if (aqi <= 40)
    styles = "bg-lime-950/60 text-lime-400 border-lime-900/50";
  else if (aqi <= 60)
    styles = "bg-yellow-950/60 text-yellow-400 border-yellow-900/50";
  else if (aqi <= 80)
    styles = "bg-orange-950/60 text-orange-400 border-orange-900/50";
  else if (aqi <= 100) styles = "bg-red-950/60 text-red-500 border-red-900/50";
  else styles = "bg-rose-950/60 text-rose-400 border-rose-900/50";

  return (
    <span
      className={`inline-flex items-center text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full border ${styles}`}
    >
      {label}
    </span>
  );
};

export default AqiBadge;
