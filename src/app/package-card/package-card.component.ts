import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { checkmarkCircleOutline, closeCircleOutline } from 'ionicons/icons';
import { WarehousePackage } from '../models/package.model';

@Component({
  selector: 'app-package-card',
  standalone: true,
  imports: [IonButton, IonIcon, NgClass],
  templateUrl: './package-card.component.html',
  styleUrls: ['./package-card.component.scss'],
})
export class PackageCardComponent {
  @Input() paquete!: WarehousePackage;
  @Output() statusChange = new EventEmitter<{ id: string; newStatus: 'INSPECTED' | 'REJECTED' }>();

  constructor() {
    addIcons({ checkmarkCircleOutline, closeCircleOutline });
  }
}
