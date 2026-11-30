import { Component, computed, inject, signal } from '@angular/core';
import {
  IonButton, IonContent, IonHeader, IonIcon, IonItem, IonItemSliding, IonList,
  IonSearchbar, IonSelect, IonSelectOption, IonTitle, IonToolbar,
} from '@ionic/angular';
import { PackageCardComponent } from '../package-card/package-card.component';
import { PackageService } from '../services/package.service';
import { PackagePriority } from '../models/package.model';
import { addIcons } from 'ionicons';
import { cubeOutline, timeOutline, checkmarkCircleOutline, closeCircleOutline } from 'ionicons/icons';

// Posiciones aproximadas en porcentajes sobre el mapa esquemático.
const CIUDADES_MAPA = [
  { nombre: 'Madrid', x: 50, y: 50 },
  { nombre: 'Sevilla', x: 31, y: 71 },
  { nombre: 'Valencia', x: 66, y: 55 },
  { nombre: 'Bilbao', x: 53, y: 17 },
  { nombre: 'Málaga', x: 42, y: 75 },
  { nombre: 'Zaragoza', x: 65, y: 35 },
];

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    IonButton, IonContent, IonHeader, IonIcon, IonItem, IonItemSliding, IonList,
    IonSearchbar, IonSelect, IonSelectOption, IonTitle, IonToolbar,
    PackageCardComponent,
  ],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage {
  constructor() {
    addIcons({ cubeOutline, timeOutline, checkmarkCircleOutline, closeCircleOutline });
  }

  private packageService = inject(PackageService);

  busqueda = signal('');
  prioridad = signal<PackagePriority | 'ALL'>('ALL');
  mensaje = signal('');

  paquetes = this.packageService.paquetes;
  pendientes = computed(() => this.paquetes().filter(paquete => paquete.status === 'IN_TRANSIT').length);
  inspeccionados = computed(() => this.paquetes().filter(paquete => paquete.status === 'INSPECTED').length);
  rechazados = computed(() => this.paquetes().filter(paquete => paquete.status === 'REJECTED').length);

  progresoRevision = computed(() => {
    const total = this.paquetes().length;
    const revisados = this.inspeccionados() + this.rechazados();

    return total === 0 ? 0 : Math.round(revisados * 100 / total);
  });

  paquetesFiltrados = computed(() => {
    const codigo = this.busqueda().trim().toLowerCase();
    const prioridad = this.prioridad();

    return this.paquetes().filter(paquete =>
      paquete.trackingCode.toLowerCase().includes(codigo) &&
      (prioridad === 'ALL' || paquete.priority === prioridad)
    );
  });

  // Solo los envíos no rechazados aparecen en los destinos previstos.
  destinosVisibles = computed(() =>
    this.paquetesFiltrados().filter(paquete => paquete.status !== 'REJECTED')
  );

  ciudadesEnMapa = computed(() => {
    const destinos = this.destinosVisibles().map(paquete => paquete.destinationHub);
    return CIUDADES_MAPA.filter(ciudad => destinos.includes(ciudad.nombre));
  });

  cambiarBusqueda(valor: string | null | undefined): void {
    this.busqueda.set(valor ?? '');
  }

  cambiarPrioridad(valor: PackagePriority | 'ALL'): void {
    this.prioridad.set(valor);
  }

  cambiarEstado(cambio: { id: string; newStatus: 'INSPECTED' | 'REJECTED' }): void {
    this.packageService.cambiarEstado(cambio.id, cambio.newStatus);
    const paquete = this.paquetes().find(item => item.id === cambio.id);
    const accion = cambio.newStatus === 'INSPECTED' ? 'inspeccionado' : 'rechazado';
    this.mensaje.set(`Paquete ${paquete?.trackingCode ?? ''} ${accion}.`);
  }
}
