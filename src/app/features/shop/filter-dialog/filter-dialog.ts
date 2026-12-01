import { Component, inject } from '@angular/core';
import { ShopService } from '../../../core/services/shop.service';
import { MatListOption, MatSelectionList } from '@angular/material/list';
import { MatAnchor } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter-dialog',
  imports: [MatSelectionList,
    MatListOption, 
    MatAnchor,
    FormsModule],
  templateUrl: './filter-dialog.html',
  styleUrl: './filter-dialog.css',
})
export class FilterDialog {
  shopService = inject(ShopService);
  private dialogRef = inject(MatDialogRef<FilterDialog>)
  data = inject(MAT_DIALOG_DATA);

  selectedBrands: string[] = this.data.selectedBrands;
  selectedTypes: string[] = this.data.selectedTypes;

  applyFilters()
  {
      this.dialogRef.close({
        selectedBrands: this.selectedBrands,
        selectedTypes: this.selectedTypes
      })
  }
}
