interface ChartCardProps {
  title: string;
  unitLabel?: string;
  children: React.ReactNode;
}

const ChartCard = ({ title, unitLabel, children }: ChartCardProps) => {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 mt-3">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted">
          {title}
        </h3>
        {unitLabel && (
          <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted">
            {unitLabel}
          </span>
        )}
      </div>
      <div className="overflow-x-auto whitespace-nowrap">
        <div className="min-w-160">{children}</div>
      </div>
      <div className="block md:hidden text-[9px] font-mono text-muted/50 uppercase tracking-widest mt-3 text-center">
        ← drag to scroll →
      </div>
    </div>
  );
};

export default ChartCard;
