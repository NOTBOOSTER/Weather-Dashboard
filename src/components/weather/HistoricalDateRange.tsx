import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Calendar, AlertTriangle } from "lucide-react";
import dayjs from "dayjs";

interface HistoricalDateRangeProps {
  startDate: Date;
  setStartDate: (date: Date) => void;
  endDate: Date;
  setEndDate: (date: Date) => void;
  rangeValid: boolean;
}

const HistoricalDateRange = ({
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  rangeValid,
}: HistoricalDateRangeProps) => {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 mt-4">
      <h2 className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted mb-4">
        Date Range
      </h2>
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <DatePicker
          selected={startDate}
          onChange={(date: Date | null) => date && setStartDate(date)}
          maxDate={endDate}
          dateFormat="dd MMM yyyy"
          customInput={
            <button className="flex items-center justify-between w-full sm:w-auto gap-3 bg-card border border-border px-4 py-2.5 rounded-xl font-mono text-xs text-white hover:bg-elevated transition-colors">
              <span className="flex items-center gap-2">
                <Calendar size={14} className="text-muted" />
                {dayjs(startDate).format("DD MMM YYYY")}
              </span>
              <span className="text-muted text-[10px] ml-4 font-sans uppercase tracking-widest">
                Start
              </span>
            </button>
          }
        />
        <span className="text-muted hidden sm:block">→</span>
        <DatePicker
          selected={endDate}
          onChange={(date: Date | null) => date && setEndDate(date)}
          minDate={startDate}
          maxDate={new Date()}
          dateFormat="dd MMM yyyy"
          customInput={
            <button className="flex items-center justify-between w-full sm:w-auto gap-3 bg-card border border-border px-4 py-2.5 rounded-xl font-mono text-xs text-white hover:bg-elevated transition-colors">
              <span className="flex items-center gap-2">
                <Calendar size={14} className="text-muted" />
                {dayjs(endDate).format("DD MMM YYYY")}
              </span>
              <span className="text-muted text-[10px] ml-4 font-sans uppercase tracking-widest">
                End
              </span>
            </button>
          }
        />
      </div>

      {!rangeValid && (
        <div className="flex items-center gap-2 mt-4 text-red-500 font-mono text-xs">
          <AlertTriangle size={14} />
          <span>
            Date range cannot exceed 2 years (730 days). Please adjust your
            selection.
          </span>
        </div>
      )}
    </div>
  );
};

export default HistoricalDateRange;
