import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { EquipmentService, Equipment } from '../services/equipment.service';

@Component({
  standalone: true,
  selector: 'app-equipment-detail',
  imports: [CommonModule],
  templateUrl: './equipment-detail.component.html',
  styleUrls: ['./equipment-detail.component.scss']
})
export class EquipmentDetailComponent implements OnInit {
  equipment: Equipment | undefined;

  constructor(
    private route: ActivatedRoute,
    private equipmentService: EquipmentService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.equipmentService.getById(id).subscribe(data => {
      this.equipment = data;
    });
  }
}