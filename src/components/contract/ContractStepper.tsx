import { useContractStore } from "../../store/contractStore";

export default function ContractStepper() {
  const contract = useContractStore((s) => s.contracts[0]);

  return (
    <div className="flex items-center gap-4 border rounded-xl p-6 bg-white">
      {["CREATED", "APPROVED", "SENT", "SIGNED", "LOCKED"].map((s) => (
        <div
          key={s}
          className={`text-xs font-bold ${
            contract?.status === s ? "text-primary" : "text-[#657b86]"
          }`}
        >
          {s}
        </div>
      ))}
    </div>
  );
}
