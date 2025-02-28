export interface Customer {
  id: string;
  name: string;
  email: string;
  mobile: string;
  address: string;
  newsletter: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  createdBy: string | null;
  updatedBy: string | null;
  rfqs: RFQ[];
}

export interface RFQ {
  id: string;
  name: string;
  customerId: string;
  createdAt: string;
  projectName: string;
  company: string;
  mobile: string;
  email: string;
  address: string;
  description: string;
  quantity: string;
  updatedAt: string;
  deletedAt: string | null;
  createdBy: string | null;
  status: string;
  isArchived: boolean;
  services: Service[];
  rfqSpecifications: RFQSpecification[];
  files: File[];
}

export interface Service {
  id: string;
  name: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  userId: string | null;
}

export interface RFQSpecification {
  id: string;
  value: string;
  rfqId: string;
  specificationId: string;
  createdAt: string;
  updatedAt: string;
  specification: Specification;
}

export interface Specification {
  id: string;
  name: string;
  slug: string;
  type: string;
  isRequired: boolean;
  isActive: boolean;
  serviceId: string | null;
  suggestions: any[];
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
  unit: string | null;
}

export interface File {
  id: string;
  filename: string;
  path: string;
  storageType: string;
  modelType: string;
  modelId: string;
  version: number;
  isActive: boolean;
  metadata: any | null;
  originalname: string;
  mimetype: string;
  size: number;
  createdAt: string;
  updatedAt: string;
}

