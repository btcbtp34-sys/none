import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { ProjectService } from '../../services/project.service';
import { DownloadService } from '../../services/download.service';
import { CountryService } from '../../services/country.service';
import { RegionService } from '../../services/region.service';
import { SalesChannelService } from '../../services/sales-channel.service';
import { ProjectTypeService } from '../../services/project-type.service';
import { UserRoleService } from '../../services/user-role.service';
import { UserManagementService } from '../../services/user-management.service';
import { SystemSettingsService } from '../../services/system-settings.service';
import { FaqService } from '../../services/faq.service';
import { FaqCategoryService } from '../../services/faq-category.service';
import { AuthService } from '../../services/auth.service';
import { TranslationService } from '../../services/translation.service';
import { CatalogService } from '../../services/catalog.service';
import { BrandService } from '../../services/brand.service';
import { ValidationRuleService } from '../../services/validation-rule.service';

export type CategoryId = 'reports' | 'system' | 'catalog' | 'validation' | 'support' | 'users' | 'settings';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit {
  router = inject(Router);
  projectService = inject(ProjectService);
  downloadService = inject(DownloadService);
  countryService = inject(CountryService);
  regionService = inject(RegionService);
  salesChannelService = inject(SalesChannelService);
  projectTypeService = inject(ProjectTypeService);
  userRoleService = inject(UserRoleService);
  userMgmtService = inject(UserManagementService);
  settingsService = inject(SystemSettingsService);
  faqService = inject(FaqService);
  faqCatService = inject(FaqCategoryService);
  authService = inject(AuthService);
  tsService = inject(TranslationService);
  catalogService = inject(CatalogService);
  brandService = inject(BrandService);
  validationRuleService = inject(ValidationRuleService);

  activeProject = this.projectService.currentProject;

  // Search & Accordion State
  searchQuery = signal<string>('');
  openCategory = signal<CategoryId | null>('system');

  categoryItemsMap: Record<CategoryId, string[]> = {
    reports: [
      'Yönetici Özeti',
      'Detay'
    ],
    system: [
      'Markalar',
      'Dil Yönetimi',
      'Dil Bakımı',
      'İndirilenler',
      'Bölgeler',
      'Ülkeler',
      'Satış Kanalları',
      'Hava Koşulları',
      'Proje Tipi',
      'Versiyon'
    ],
    catalog: [
      'Sistem',
      'Ürün Grubu',
      'Ürün Tipi',
      'Ürün Ailesi',
      'Ürün'
    ],
    validation: [
      'Doğrulama Kuralları'
    ],
    support: [
      'Kategoriler',
      'SSS',
      'Eğitim',
      'Bize Ulaşın'
    ],
    users: [
      'Organizasyonel Roller',
      'Kullanıcı Yönetimi'
    ],
    settings: [
      'Parametreler',
      'Sistem Yedek & Geri Yükle'
    ]
  };

  ngOnInit() {
    this.syncCategoryWithRoute(this.router.url);

    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      if (!this.searchQuery().trim()) {
        this.syncCategoryWithRoute(event.urlAfterRedirects || event.url);
      }
    });
  }

  private syncCategoryWithRoute(url: string) {
    if (url.includes('/dogrulama-motoru')) {
      this.openCategory.set('validation');
    } else if (url.includes('/raporlar')) {
      this.openCategory.set('reports');
    } else if (url.includes('/katalog')) {
      this.openCategory.set('catalog');
    } else if (url.includes('roller') || url.includes('kullanici')) {
      this.openCategory.set('users');
    } else if (url.includes('parametre') || url.includes('yedek')) {
      this.openCategory.set('settings');
    } else if (url.includes('kategori') || url.includes('sikca') || url.includes('egitim') || url.includes('ulasin')) {
      this.openCategory.set('support');
    } else {
      this.openCategory.set('system');
    }
  }

  toggleCategory(cat: CategoryId) {
    if (this.openCategory() === cat) {
      this.openCategory.set(null);
    } else {
      this.openCategory.set(cat);
    }
  }

  isCategoryOpen(cat: CategoryId): boolean {
    if (this.searchQuery().trim()) {
      return this.categoryHasMatches(cat);
    }
    return this.openCategory() === cat;
  }

  matchesSearch(titleKey: string): boolean {
    const q = this.searchQuery().trim().toLowerCase();
    if (!q) return true;

    const directMatch = titleKey.toLowerCase().includes(q);
    const translatedMatch = this.tsService.translate(titleKey).toLowerCase().includes(q);
    return directMatch || translatedMatch;
  }

  // Markalar ve Ayarlar menüsü yalnızca Software Admin'e görünür
  isCategoryVisible(cat: CategoryId): boolean {
    if (cat === 'settings') return this.authService.isSoftwareAdmin();
    // Doğrulama Motoru Country Admin ve Business Admin'de görünmez
    if (cat === 'validation') return !this.authService.isCountryAdmin() && !this.authService.isBusinessAdmin();
    // Kullanıcı & Yetkiler Business Admin'de görünmez
    if (cat === 'users') return !this.authService.isBusinessAdmin();
    return true;
  }

  isItemVisible(titleKey: string): boolean {
    if (titleKey === 'Markalar') return this.authService.isSoftwareAdmin();
    // Bölgeler Country Admin'de görünmez
    if (titleKey === 'Bölgeler') return !this.authService.isCountryAdmin();
    return true;
  }

  categoryHasMatches(cat: CategoryId): boolean {
    if (!this.isCategoryVisible(cat)) return false;
    const q = this.searchQuery().trim().toLowerCase();
    if (!q) return true;

    const items = (this.categoryItemsMap[cat] || []).filter(item => this.isItemVisible(item));
    return items.some(item => this.matchesSearch(item));
  }

  hasAnyMatches(): boolean {
    if (!this.searchQuery().trim()) return true;
    const cats: CategoryId[] = ['reports', 'system', 'catalog', 'validation', 'support', 'users', 'settings'];
    return cats.some(c => this.categoryHasMatches(c));
  }

  clearSearch() {
    this.searchQuery.set('');
    this.syncCategoryWithRoute(this.router.url);
  }
}
