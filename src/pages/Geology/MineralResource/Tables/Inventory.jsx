export default function Inventory() {
  const data = [
    {
      id: 1,
      deposit: "Lutopan Pit",
      measured: { tonnage: 239000000, grade: "0.29%" },
      indicated: { tonnage: 18700000, grade: "0.17%" },
      inferred: { tonnage: 63200000, grade: "0.16%" },
      combined: { tonnage: 320900000, grade: "0.26%" },
    },
    {
      id: 2,
      deposit: "Carmen Pit",
      measured: { tonnage: 147800000, grade: "0.29%" },
      indicated: { tonnage: 47100000, grade: "0.32%" },
      inferred: { tonnage: 91700000, grade: "0.26%" },
      combined: { tonnage: 286600000, grade: "0.29%" },
    },
    {
      id: 3,
      deposit: "Total",
      measured: { tonnage: 386800000, grade: "0.29%" },
      indicated: { tonnage: 65800000, grade: "0.28%" },
      inferred: { tonnage: 154900000, grade: "0.22%" },
      combined: { tonnage: 607500000, grade: "0.27%" },
    },
  ];

  const date = new Date("2025-02-28");
  const formattedDate = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="max-w-5xl mx-auto overflow-x-auto p-6 bg-white rounded-xl shadow-xl">
      <table className="w-full border-collapse text-lg text-center bg-white shadow-lg overflow-hidden">
        <thead>
          <tr>
            <th
              colSpan="9"
              className=" text-gray-700 py-4 font-bold text-xl uppercase tracking-wide"
            >
              Mineral Resources Inventory as of {formattedDate} at 0.12% Cu
              cut-off
            </th>
          </tr>
          <tr className="bg-gray-800 text-white">
            <th rowSpan="2" className="py-2 border border-white">
              Deposit
            </th>
            <th colSpan="2" className="py-2 border border-white">
              Measured
            </th>
            <th colSpan="2" className="py-2 border border-white">
              Indicated
            </th>
            <th colSpan="2" className="py-2 border border-white">
              Inferred
            </th>
            <th colSpan="2" className="py-2 border border-white">
              Combined
            </th>
          </tr>
          <tr className="bg-gray-800 text-white">
            <th className="py-1 border border-white">Tonnage</th>
            <th className="py-1 border border-white">Grade</th>
            <th className="py-1 border border-white">Tonnage</th>
            <th className="py-1 border border-white">Grade</th>
            <th className="py-1 border border-white">Tonnage</th>
            <th className="py-1 border border-white">Grade</th>
            <th className="py-1 border border-white">Tonnage</th>
            <th className="py-1 border border-white">Grade</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr
              key={row.id}
              className={`${
                index % 2 === 0 ? "bg-gray-100" : "bg-white"
              } hover:bg-gray-200 transition-all ${
                index === data.length - 1 ? "font-bold" : "" // Apply font-bold to the last row
              }`}
            >
              <td className="py-2 border font-semibold">{row.deposit}</td>
              <td className="py-2 border">
                {row.measured.tonnage.toLocaleString()}
              </td>
              <td className="py-2 border">{row.measured.grade}</td>
              <td className="py-2 border">
                {row.indicated.tonnage.toLocaleString()}
              </td>
              <td className="py-2 border">{row.indicated.grade}</td>
              <td className="py-2 border">
                {row.inferred.tonnage.toLocaleString()}
              </td>
              <td className="py-2 border">{row.inferred.grade}</td>
              <td className="py-2 border">
                {row.combined.tonnage.toLocaleString()}
              </td>
              <td className="py-2 border">{row.combined.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};


