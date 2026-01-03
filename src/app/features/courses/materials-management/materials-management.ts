import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatChipsModule } from '@angular/material/chips';
import { ToastrService } from 'ngx-toastr';
import { MaterialService, MaterialResponse } from '../../../core/services/material.service';
import { MaterialDialog } from './material-dialog';

@Component({
  selector: 'app-materials-management',
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatDialogModule,
    MatToolbarModule,
    MatChipsModule
  ],
  templateUrl: './materials-management.html',
  styleUrl: './materials-management.scss'
})
export class MaterialsManagement implements OnInit {
  courseId = signal<number>(0);
  materials = signal<MaterialResponse[]>([]);
  loading = signal(false);
  displayedColumns: string[] = ['title', 'type', 'storagePath', 'actions'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private materialService: MaterialService,
    private dialog: MatDialog,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('courseId');
    if (id) {
      this.courseId.set(+id);
      this.loadMaterials();
    }
  }

  /**
   * Load materials for course
   */
  loadMaterials(): void {
    this.loading.set(true);
    this.materialService.getMaterialsByCourse(this.courseId()).subscribe({
      next: (data) => {
        this.materials.set(data);
        this.loading.set(false);
      },
      error: (error) => {
        this.toastr.error('Failed to load materials', 'Error');
        this.loading.set(false);
      }
    });
  }

  /**
   * Open create material dialog
   */
  createMaterial(): void {
    const dialogRef = this.dialog.open(MaterialDialog, {
      width: '600px',
      data: { courseId: this.courseId() }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadMaterials();
      }
    });
  }

  /**
   * Delete material
   */
  deleteMaterial(materialId: number): void {
    if (confirm('Are you sure you want to delete this material?')) {
      this.materialService.deleteMaterial(this.courseId(), materialId).subscribe({
        next: () => {
          this.toastr.success('Material deleted successfully', 'Success');
          this.loadMaterials();
        },
        error: (error) => {
          this.toastr.error('Failed to delete material', 'Error');
        }
      });
    }
  }

  /**
   * Go back to course view
   */
  goBack(): void {
    this.router.navigate(['/courses', this.courseId()]);
  }

  /**
   * Get material icon
   */
  getMaterialIcon(type: string): string {
    switch (type.toUpperCase()) {
      case 'PDF':
        return 'picture_as_pdf';
      case 'VIDEO':
        return 'video_library';
      case 'DOCUMENT':
        return 'description';
      default:
        return 'insert_drive_file';
    }
  }
}
