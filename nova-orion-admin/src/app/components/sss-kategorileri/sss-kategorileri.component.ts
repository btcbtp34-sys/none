import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FaqCategoryService, FaqCategoryItem, CategoryModuleType } from '../../services/faq-category.service';
import { PageTitleService } from '../../services/page-title.service';
import { TranslationService } from '../../services/translation.service';
import { BrandService } from '../../services/brand.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sss-kategorileri',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sss-kategorileri.component.html',
  styleUrl: './sss-kategorileri.component.css'
})
export class SssKategorileriComponent implements OnInit {
  catService = inject(FaqCategoryService);
  pageTitleService = inject(PageTitleService);
  tsService = inject(TranslationService);
  brandService = inject(BrandService);
  authService = inject(AuthService);

  showModal = false;
  editingId: number | null = null;
  selectedModuleFilter: 'ALL' | CategoryModuleType = 'ALL';

  formCategoryName = '';
  formModule: CategoryModuleType = 'SSS';
  formDescription = '';
  formBrandId: number | null = null;

  ngOnInit() {
    this.pageTitleService.setPage('Kategoriler', 'SSS, Eğitim ve Bize Ulaşın modülleri için merkezi kategori yönetimi');
  }

  get categoryList(): FaqCategoryItem[] {
    // Business Admin yalnızca kendi markasının kategorilerini görür
    const list = this.catService.categories().filter(c => this.authService.canSeeBrand(c.brandId));
    if (this.selectedModuleFilter === 'ALL') {
      return list;
    }
    return list.filter(c => c.module === this.selectedModuleFilter);
  }

  openAddModal() {
    this.editingId = null;
    this.resetForm();
    this.showModal = true;
  }

  openEditModal(item: FaqCategoryItem) {
    this.editingId = item.id;
    this.formCategoryName = item.name;
    this.formModule = item.module || 'SSS';
    this.formDescription = item.description;
    this.formBrandId = item.brandId ?? null;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.editingId = null;
  }

  resetForm() {
    this.formCategoryName = '';
    this.formModule = this.selectedModuleFilter !== 'ALL' ? this.selectedModuleFilter : 'SSS';
    this.formDescription = '';
    this.formBrandId = this.brandService.defaultBrandId();
  }

  saveCategory() {
    if (!this.formCategoryName.trim()) return;
    if (this.formBrandId === null) {
      alert(this.tsService.translate('Lütfen bir marka seçiniz.'));
      return;
    }

    if (this.editingId) {
      this.catService.updateCategory(this.editingId, {
        name: this.formCategoryName.trim(),
        module: this.formModule,
        description: this.formDescription.trim(),
        brandId: this.formBrandId,
        status: 'Aktif'
      });
    } else {
      this.catService.addCategory({
        name: this.formCategoryName.trim(),
        module: this.formModule,
        description: this.formDescription.trim(),
        brandId: this.formBrandId,
        status: 'Aktif'
      });
    }

    this.closeModal();
  }

  deleteCategory(id: number) {
    if (confirm(this.tsService.translate('Bu kategoriyi silmek istediğinizden emin misiniz?'))) {
      this.catService.deleteCategory(id);
    }
  }

  toggleCategoryStatus(id: number) {
    this.catService.toggleStatus(id);
  }
}
