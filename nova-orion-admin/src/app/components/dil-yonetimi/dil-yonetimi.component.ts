import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LanguageService, LanguageItem } from '../../services/language.service';
import { PageTitleService } from '../../services/page-title.service';
import { TranslationService } from '../../services/translation.service';
import { AuthService } from '../../services/auth.service';
import { languageFlagUrl, onFlagError } from '../../shared/flags';

@Component({
  selector: 'app-dil-yonetimi',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dil-yonetimi.component.html',
  styleUrl: './dil-yonetimi.component.css'
})
export class DilYonetimiComponent implements OnInit {
  readonly languageFlagUrl = languageFlagUrl;
  readonly onFlagError = onFlagError;
  langService = inject(LanguageService);
  authService = inject(AuthService);
  pageTitleService = inject(PageTitleService);
  tsService = inject(TranslationService);

  showModal = false;
  editingId: number | null = null;

  formCode = '';
  formName = '';
  formIsDefault = false;

  // Business Admin ve Country Admin dilleri yalnızca görüntüler; ekleme, düzenleme, durum değişikliği ve silme yapamaz
  get readOnly(): boolean {
    return this.authService.isBusinessAdmin() || this.authService.isCountryAdmin();
  }

  get canDeleteLanguage(): boolean {
    return this.authService.isSuperAdmin() && !this.readOnly;
  }

  ngOnInit() {
    this.pageTitleService.setPage('Dil Yönetimi', 'Sistemde kullanılan dillerin tanımlanması ve durum yönetimi');
  }

  openAddModal() {
    if (this.readOnly) return;
    this.editingId = null;
    this.resetForm();
    this.showModal = true;
  }

  openEditModal(item: LanguageItem) {
    if (this.readOnly) return;
    this.editingId = item.id;
    this.formCode = item.code;
    this.formName = item.name;
    this.formIsDefault = !!item.isDefault;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.editingId = null;
  }

  resetForm() {
    this.formCode = '';
    this.formName = '';
    this.formIsDefault = false;
  }

  saveLanguage() {
    if (this.readOnly) return;
    if (!this.formCode.trim() || !this.formName.trim()) return;

    if (this.editingId) {
      this.langService.updateLanguage(this.editingId, {
        code: this.formCode.trim().toLowerCase(),
        name: this.formName.trim(),
        isDefault: this.formIsDefault
      });
    } else {
      this.langService.addLanguage({
        code: this.formCode.trim().toLowerCase(),
        name: this.formName.trim(),
        isDefault: this.formIsDefault,
        status: 'Aktif'
      });
    }

    this.closeModal();
  }

  deleteLanguage(id: number) {
    if (!this.canDeleteLanguage) {
      alert(this.tsService.translate('Dil silme yetkisi yalnızca Süper Admin (Super Admin) kullanıcısına aittir.'));
      return;
    }
    if (confirm(this.tsService.translate('Bu dili silmek istediğinizden emin misiniz?'))) {
      this.langService.deleteLanguage(id);
    }
  }

  toggleStatus(id: number) {
    if (this.readOnly) return;
    this.langService.toggleStatus(id);
  }
}
