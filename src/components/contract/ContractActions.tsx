import { useContractStore } from "../../store/contractStore";
import { CONTRACT_TRANSITIONS } from "../../utils/lifecycle";

export default function ContractActions() {
  const { contracts, transitionStatus } = useContractStore();
  const contract = contracts[0];

  if (!contract) return null;

  const allowed = CONTRACT_TRANSITIONS[contract.status];

  return (
    <div className="bg-white rounded-xl border p-6 space-y-3">
      {allowed.map((next) => (
        <button
          key={next}
          onClick={() => transitionStatus(contract.id, next)}
          className="w-full bg-primary text-white py-2 rounded-lg font-bold"
        >
          Move to {next}
        </button>
      ))}
    </div>
  );
}
