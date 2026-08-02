type Props = {
  headers: string[];
  children: React.ReactNode;
};

export default function Table({
  headers,
  children,
}: Props) {
  return (
    <div className="overflow-hidden rounded-xl border bg-white">

      <table className="w-full">

        <thead className="bg-slate-100">

          <tr>

            {headers.map((h) => (
              <th
                key={h}
                className="
                border-b
                px-4
                py-3
                text-left
                font-semibold
                "
              >
                {h}
              </th>
            ))}

          </tr>

        </thead>

        <tbody>

          {children}

        </tbody>

      </table>

    </div>
  );
}