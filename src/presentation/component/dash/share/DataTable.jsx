import "../../../styles/request.css";

export default function DataTable({ columns = [], data = [], loading = false, selectedRowId = null,
  onRowClick,}) {
    return (
        <div className="table-wrapper">
            <table className="data-table">
                <thead>
                    <tr>
                        {columns.map((column) => (
                            <th key={column.key}  className={column.className || ""}>{column.title}</th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan={columns.length} className="empty-table" aria-live="polite">
                                Loading...
                            </td>
                        </tr>
                    ) : data.length > 0 ? (
                        data.map((row, rowIndex) => (
                            <tr key={row.id ?? rowIndex} 
                              className={selectedRowId === row.id ? "row-selected" : ""}
              onClick={() => onRowClick?.(row)}
                            >
                                {columns.map((column) => (
                                    <td key={column.key}
                                   className={column.className || ""}
                                    >
                                        {column.render
                                            ? column.render(row)
                                            : row[column.key]}
                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={columns.length} className="empty-table">
                                No data found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
