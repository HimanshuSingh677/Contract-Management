export enum ContractStatus {
  CREATED = "CREATED",
  APPROVED = "APPROVED",
  SENT = "SENT",
  SIGNED = "SIGNED",
  LOCKED = "LOCKED",
  REVOKED = "REVOKED",
}

export interface Contract {
  id: string;
  name: string;
  blueprintId: string;
  status: ContractStatus;
  fieldValues: Record<string, any>;
  createdAt: string;
}
