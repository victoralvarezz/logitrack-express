import { Injectable, signal } from '@angular/core';
import { PackageStatus, WarehousePackage } from '../models/package.model';

@Injectable({ providedIn: 'root' })
export class PackageService {
  // Datos y plazos simulados para trabajar sin servidor.
  private datos = signal<WarehousePackage[]>([
    { id: 'aaf43c3e-fafe-4269-a462-4370365452c1', trackingCode: 'LTK-1001-ES', destinationHub: 'Madrid', weightKg: 2.4, estimatedDeliveryHours: 8, priority: 'CRITICAL', status: 'IN_TRANSIT', timestamp: new Date('2026-11-28T09:15:00') },
    { id: '2d880faa-7890-4bf7-baa3-4687f5fae0b5', trackingCode: 'LTK-1002-ES', destinationHub: 'Sevilla', weightKg: 1.2, estimatedDeliveryHours: 24, priority: 'STANDARD', status: 'IN_TRANSIT', timestamp: new Date('2026-11-28T10:20:00') },
    { id: 'bfa8061c-e985-4e11-9847-e335df09f98b', trackingCode: 'LTK-1003-ES', destinationHub: 'Valencia', weightKg: 4.8, estimatedDeliveryHours: 18, priority: 'LOW', status: 'INSPECTED', timestamp: new Date('2026-11-28T11:00:00') },
    { id: 'c5c09bdc-9370-4fee-a532-3c928e084f8d', trackingCode: 'LTK-1004-ES', destinationHub: 'Bilbao', weightKg: 3.1, estimatedDeliveryHours: 22, priority: 'CRITICAL', status: 'IN_TRANSIT', timestamp: new Date('2026-11-28T12:05:00') },
    { id: 'c4b1a93a-11a7-4b99-9397-44a6f53c0097', trackingCode: 'LTK-1005-ES', destinationHub: 'Málaga', weightKg: 0.9, estimatedDeliveryHours: 30, priority: 'STANDARD', status: 'REJECTED', timestamp: new Date('2026-11-28T13:30:00') },
    { id: '09a34db8-6eb6-4c7a-a88b-6558c02360b2', trackingCode: 'LTK-1006-ES', destinationHub: 'Zaragoza', weightKg: 5.0, estimatedDeliveryHours: 20, priority: 'LOW', status: 'IN_TRANSIT', timestamp: new Date('2026-11-28T14:10:00') },
  ]);

  paquetes = this.datos.asReadonly();

  cambiarEstado(id: string, estado: PackageStatus): void {
    this.datos.update(paquetes => paquetes.map(paquete =>
      paquete.id === id && paquete.status === 'IN_TRANSIT'
        ? { ...paquete, status: estado }
        : paquete
    ));
  }
}
