import { useContractStore } from "../../store/contractStore";

export default function ContractsTable() {
  const contracts = useContractStore((s) => s.contracts);

  return (
    <div className="overflow-hidden rounded-xl border border-[#dce2e5]">
      <table className="w-full text-left">
        <thead className="bg-[#f8f9fa]">
          <tr>
            <th className="px-6 py-4 text-xs uppercase">Contract Name</th>
            <th className="px-6 py-4 text-xs uppercase">Blueprint</th>
            <th className="px-6 py-4 text-xs uppercase">Status</th>
            <th className="px-6 py-4 text-xs uppercase">Created</th>
            <th className="px-6 py-4 text-xs uppercase text-right">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {contracts.map((c) => (
            <tr key={c.id} className="hover:bg-gray-50">
              <td className="px-6 py-5 font-bold">{c.name}</td>
              <td className="px-6 py-5 text-[#657b86]">
                {c.blueprintId}
              </td>
              <td className="px-6 py-5">
                <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">
                  {c.status}
                </span>
              </td>
              <td className="px-6 py-5 text-[#657b86]">
                {new Date(c.createdAt).toDateString()}
              </td>
              <td className="px-6 py-5 text-right">
                <a
                  href={`/contract/${c.id}`}
                  className="text-primary font-bold text-sm"
                >
                  View
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
