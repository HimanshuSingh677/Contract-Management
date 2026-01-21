export type FieldType = 'text' | 'paragraph' | 'date' | 'signature' | 'initials' | 'checkbox' | 'dropdown';

export interface FieldPosition {
  x: number;
  y: number;
}

export interface Field {
  id: string;
  type: FieldType;
  label: string;
  required?: boolean;
  position?: FieldPosition; // For canvas
  options?: string[]; // For dropdown
  role?: string; // e.g. "Disclosing Party", "Receiving Party"
}

export interface Blueprint {
  id: string;
  name: string;
  category?: string; // e.g. "Standard MSA", "HR"
  fields: Field[];
  content?: string; // The base HTML/Text content of the document
  createdAt: string;
  updatedAt: string;
}

export type ContractStatus = 'active' | 'pending' | 'signed' | 'revoked' | 'locked';

export interface Contract {
  id: string;
  name: string;
  blueprintId: string;
  blueprintName: string;
  status: ContractStatus;
  signatories: {
    role: string;
    name: string;
    email: string;
    status: 'pending' | 'signed';
    signedAt?: string;
  }[];
  fieldValues: Record<string, any>; // fieldId -> value
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  role: string;
  avatar: string;
}
