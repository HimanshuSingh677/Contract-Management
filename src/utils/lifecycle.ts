import { ContractStatus } from "../models/Contract";

export const CONTRACT_TRANSITIONS: Record<
  ContractStatus,
  ContractStatus[]
> = {
  [ContractStatus.CREATED]: [ContractStatus.APPROVED, ContractStatus.REVOKED],
  [ContractStatus.APPROVED]: [ContractStatus.SENT],
  [ContractStatus.SENT]: [ContractStatus.SIGNED, ContractStatus.REVOKED],
  [ContractStatus.SIGNED]: [ContractStatus.LOCKED],
  [ContractStatus.LOCKED]: [],
  [ContractStatus.REVOKED]: [],
};

export function canTransition(
  from: ContractStatus,
  to: ContractStatus
) {
  return CONTRACT_TRANSITIONS[from].includes(to);
}
