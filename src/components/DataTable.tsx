import { type FC } from "react";
import { fmt } from "../utils/formatters";

interface DataTableProps {
  data: any[] | undefined;
  rowCount: number;
}

export const DataTable: FC<DataTableProps> = ({ data, rowCount }) => {
  if (!data?.length) return null;
  const keys = Object.keys(data[0]);
  let foot = "";
  if (data.length > 50) foot = `// showing 50 of ${data.length.toLocaleString()} records`;
  else if (rowCount > data.length) foot = `// ${data.length} records · ${rowCount.toLocaleString()} total`;
  else foot = `// ${data.length} record${data.length !== 1 ? "s" : ""} returned`;

  return (
    <div className="tw">
      <div className="ts">
        <table>
          <thead><tr>{keys.map(k => <th key={k}>{k}</th>)}</tr></thead>
          <tbody>
            {data.slice(0, 50).map((row, i) => (
              <tr key={i}>
                {Object.entries(row).map(([, v], j) => {
                  const isN = !isNaN(parseFloat(v as any)) && v !== null && v !== "";
                  return <td key={j} className={isN ? "n" : ""}>{fmt(v)}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="tf">{foot}</div>
    </div>
  );
};
