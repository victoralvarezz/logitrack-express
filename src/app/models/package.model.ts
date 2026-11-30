export type PackagePriority = 'CRITICAL' | 'STANDARD' | 'LOW';
export type PackageStatus = 'IN_TRANSIT' | 'INSPECTED' | 'REJECTED';

export interface WarehousePackage {
  id: string;
  trackingCode: string;
  destinationHub: string;
  weightKg: number;
  estimatedDeliveryHours: number;
  priority: PackagePriority;
  status: PackageStatus;
  timestamp: Date;
}
