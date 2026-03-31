interface Column<T> {
  key: string;
  header: string;
  render: (item: T) => React.ReactNode;
  align?: 'left' | 'right' | 'center';
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (item: T) => string;
}

export default function DataTable<T>({ columns, data, keyExtractor }: DataTableProps<T>) {
  return (
    <table className="w-full text-left border-collapse text-sm">
      <thead>
        <tr className="border-b border-border text-text-muted">
          {columns.map((col) => (
            <th key={col.key} className="py-3 px-2 font-medium" style={{ textAlign: col.align || 'left' }}>
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={keyExtractor(item)} className="border-b border-border last:border-b-0">
            {columns.map((col) => (
              <td key={col.key} className="py-4 px-2" style={{ textAlign: col.align || 'left' }}>
                {col.render(item)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
