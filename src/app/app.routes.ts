import { Routes } from '@angular/router';
import { EquipmentListComponent } from './equipment-list/equipment-list.component';
import { EquipmentDetailComponent } from './equipment-detail/equipment-detail.component';

export const routes: Routes = [
  { path: '', component: EquipmentListComponent },
  { path: 'equipment/:id', component: EquipmentDetailComponent }
];