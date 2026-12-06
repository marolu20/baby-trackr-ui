import {
    Table,
    TableHead,
    TableHeadCell,
    TableBody,
    TableRow,
    TableCell
} from "flowbite-react";
import { formatReportDate } from "../../utils/DateUtils.js";

function formatCellValue(value, column) {
    if (column.formatter) {
        return column.formatter(value);
    }

    if (column.key === "label") {
        return formatReportDate(value)
    }

    if (column.unit) {
        return `${value} ${column.unit}`
    }

    return value
}
export default function HistoricalReportTable({
  columns,
  rows,
  totals,
  emptyTitle,
  emptyMessage
}) {

    if (rows.length === 0) {
        return (<div className="flex flex-col items-center gap-2 py-10 text-center">
            <h4 className="font-medium text-gray-700">
                {emptyTitle}
            </h4>
            <p className="text-sm text-gray-500">
                {emptyMessage}
            </p>
        </div>
        )
    }

    return (
        <Table>
            <TableHead>
                <TableRow>
                    {columns.map((column) => (
                        <TableHeadCell
                            key={column.key}
                            className={column.key === "label" ? "text-left" : "text-right"}
                        >
                            {column.label}
                        </TableHeadCell>
                    ))}
                </TableRow>
            </TableHead>

            <TableBody>
                {rows.map((row) => (
                    <TableRow key={row.label}>
                        {columns.map((column) => (
                            <TableCell
                                key={column.key}
                                className={column.key === "label" ? "text-left" : "text-right"}
                            >
                                {formatCellValue(row[column.key], column)}
                            </TableCell>
                        ))}
                    </TableRow>
                ))}

                <TableRow className="bg-gray-50 font-semibold text-gray-900 border-t border-gray-200">
                    {columns.map((column) => (
                        <TableCell
                            key={column.key}
                            className={column.key === "label" ? "text-left" : "text-right"}
                        >
                            {column.key === "label"
                                ? "Total"
                                : formatCellValue(totals[column.key], column)}
                        </TableCell>
                    ))}
                </TableRow>
            </TableBody>
        </Table>
    );
}