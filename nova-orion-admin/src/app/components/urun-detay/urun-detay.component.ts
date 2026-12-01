import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  CatalogService,
  CatalogItem,
  CatalogStatus,
  ProductImageGroups,
  emptyImageGroups
} from '../../services/catalog.service';
import { BrandService } from '../../services/brand.service';
import { PRODUCT_CARDS, ProductCardField } from '../../data/product-card';
import { PageTitleService } from '../../services/page-title.service';
import { TranslationService } from '../../services/translation.service';
import { AuthService } from '../../services/auth.service';
import { CountryTreeComponent } from '../shared/country-tree/country-tree.component';
import { VersionChecklistComponent } from '../shared/version-checklist/version-checklist.component';
import { ImageGroupsComponent } from '../shared/image-groups/image-groups.component';

export type ProductTab = 'genel' | 'gorseller' | 'iliskiler';

@Component({
  selector: 'app-urun-detay',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, CountryTreeComponent, VersionChecklistComponent, ImageGroupsComponent],
  templateUrl: './urun-detay.component.html',
  styleUrls: ['../katalog/katalog.component.css', './urun-detay.component.css']
})
export class UrunDetayComponent implements OnInit {
  route = inject(ActivatedRoute);
  router = inject(Router);
  catalogService = inject(CatalogService);
  pageTitleService = inject(PageTitleService);
  tsService = inject(TranslationService);
  authService = inject(AuthService);
  brandService = inject(BrandService);

  // Genel Bilgiler sekmesindeki kartlar "ürün kart.xlsx" sınıflandırmasına göredir
  readonly cards = PRODUCT_CARDS;

  tabs: { id: ProductTab; label: string }[] = [
    { id: 'genel', label: 'Genel Bilgiler' },
    { id: 'gorseller', label: 'Görseller' },
    { id: 'iliskiler', label: 'İlişkiler' }
  ];
  activeTab: ProductTab = 'genel';

  productId: number | null = null;
  notFound = false;

  // Form Fields
  formName = '';
  formDescription = '';
  formUnbrandedName = '';
  formVersion = '';
  private groupId: number | null = null;
  private typeId: number | null = null;
  formFamilyId: number | null = null;
  formStatus: CatalogStatus = 'Aktif';
  formImageGroups: ProductImageGroups = emptyImageGroups();
  formBrandId: number | null = null;
  formSystemId: number | null = null;
  // Kartlardaki teknik özellikler (alan anahtarı → değer)
  formSpecs: Record<string, string> = {};

  // İlişkiler
  formVersionIds: number[] = [];
  formCountryIds: number[] = [];

  formError = '';
  saveMessage = '';
  saveWarning = '';

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      this.productId = idParam && idParam !== 'yeni' ? Number(idParam) : null;
      this.loadProduct();
    });
  }

  private loadProduct() {
    const product = this.productId !== null ? this.catalogService.getItem('urun', this.productId) : undefined;
    this.notFound = this.productId !== null && !product;

    this.formName = product?.name ?? '';
    this.formDescription = product?.description ?? '';
    this.formUnbrandedName = product?.unbrandedName ?? '';
    this.formVersion = product?.version ?? '';
    this.groupId = product?.parentIds[0] ?? null;
    this.typeId = product?.productTypeId ?? null;
    this.formFamilyId = product?.productFamilyId ?? null;
    this.formStatus = product?.status ?? 'Aktif';
    this.formImageGroups = { ...emptyImageGroups(), ...product?.imageGroups };
    this.formBrandId = product?.brandId ?? (product ? null : this.brandService.defaultBrandId());
    this.formSystemId = product?.systemIds?.[0] ?? null;
    this.formSpecs = { ...this.legacySpecs(product), ...product?.specs };
    this.formVersionIds = [...(product?.versionIds ?? [])];
    this.formCountryIds = [...(product?.countryIds ?? [])];
    this.formError = '';

    this.pageTitleService.setPage(product ? product.name : 'Yeni Ürün', 'Ürün detayları');
  }

  // Eski Boyut / Kapasite kartlarındaki değerler yeni kart alanlarına taşınır (güç tüketimi W → kW)
  private legacySpecs(product: CatalogItem | undefined): Record<string, string> {
    const out: Record<string, string> = {};
    const put = (key: string, value: number | string | null | undefined, divide = 1) => {
      if (value === null || value === undefined || value === '') return;
      out[key] = typeof value === 'number' ? String(+(value / divide).toFixed(4)) : value;
    };
    const d = product?.dimensions;
    const c = product?.capacity;
    put('Width_mm', d?.width);
    put('Height_mm', d?.height);
    put('Depth_mm', d?.depth);
    put('NetWeight_kg', d?.netWeight);
    put('GrossWeight_kg', d?.grossWeight);
    put('NominalCapacity_kW', c?.nominalCapacity);
    put('PowerSupply', c?.powerSupply);
    put('CoolingCapacity_kW', c?.coolingCapacity);
    put('CoolingSensibleCapacity_kW', c?.coolingSensibleCapacity);
    put('CoolingPowerInput_kW', c?.coolingPowerInput, 1000);
    put('HeatingCapacity_kW', c?.heatingCapacity);
    put('HeatingPowerInput_kW', c?.heatingPowerInput, 1000);
    return out;
  }

  get formGroupId(): number | null {
    return this.groupId;
  }

  set formGroupId(id: number | null) {
    this.groupId = id;
    // Grup değişince yeni gruba uymayan tip ve aile seçimlerini temizle
    if (!this.typeOptions.some(t => t.id === this.typeId)) this.typeId = null;
    this.resetFamilyIfInvalid();
    this.resetSystemIfInvalid();
  }

  get formTypeId(): number | null {
    return this.typeId;
  }

  set formTypeId(id: number | null) {
    this.typeId = id;
    this.resetFamilyIfInvalid();
    this.resetSystemIfInvalid();
  }

  private resetFamilyIfInvalid() {
    if (!this.familyOptions.some(f => f.id === this.formFamilyId)) this.formFamilyId = null;
  }

  private resetSystemIfInvalid() {
    if (!this.systemOptions.some(sys => sys.id === this.formSystemId)) this.formSystemId = null;
  }

  get systemOptions(): CatalogItem[] {
    return this.catalogService.systemOptions(this.groupId, this.typeId);
  }

  get typeOptions(): CatalogItem[] {
    return this.catalogService.productTypeOptions(this.groupId);
  }

  get familyOptions(): CatalogItem[] {
    return this.catalogService.productFamilyOptions(this.groupId, this.typeId);
  }

  // Görseller

  get totalImageCount(): number {
    return Object.values(this.formImageGroups).reduce((sum, list) => sum + list.length, 0);
  }

  // Kaydet

  // Country Admin katalog kayıtlarını yalnızca görüntüler
  get readOnly(): boolean {
    return this.authService.isCountryAdmin();
  }

  saveProduct() {
    if (this.readOnly) return;
    this.saveMessage = '';
    this.saveWarning = '';
    const name = this.formName.trim();

    if (!name) {
      return this.showError('Lütfen ad alanını doldurunuz.');
    }
    if (this.groupId === null) {
      return this.showError('Lütfen bir ürün grubu seçiniz.');
    }
    if (this.typeOptions.length > 0 && this.typeId === null) {
      return this.showError('Lütfen bir ürün tipi seçiniz.');
    }
    if (this.familyOptions.length > 0 && this.formFamilyId === null) {
      return this.showError('Lütfen bir ürün ailesi seçiniz.');
    }

    const payload = {
      name,
      description: this.formDescription.trim(),
      parentIds: [this.groupId],
      productTypeId: this.typeId,
      productFamilyId: this.formFamilyId,
      unbrandedName: this.formUnbrandedName.trim(),
      version: this.formVersion.trim(),
      imageGroups: this.formImageGroups,
      versionIds: this.formVersionIds,
      countryIds: this.formCountryIds,
      brandId: this.formBrandId,
      systemIds: this.formSystemId !== null ? [this.formSystemId] : [],
      specs: this.cleanSpecs(),
      status: this.formStatus
    };

    let persisted: boolean;
    if (this.productId !== null) {
      persisted = this.catalogService.updateItem('urun', this.productId, payload);
      this.pageTitleService.setPage(name, 'Ürün detayları');
    } else {
      const result = this.catalogService.addItem('urun', payload);
      persisted = result.persisted;
      this.router.navigate(['/katalog/urun', result.id], { replaceUrl: true });
    }

    this.formError = '';
    this.saveMessage = this.tsService.translate('Ürün kaydedildi.');
    if (!persisted) {
      this.saveWarning = this.tsService.translate(
        'Tarayıcı depolama alanı doldu; değişiklikler sayfa yenilenince kaybolabilir. Görsel sayısını azaltmayı deneyin.'
      );
    }
  }

  // Boş bırakılan alanlar kaydedilmez
  private cleanSpecs(): Record<string, string> {
    const out: Record<string, string> = {};
    for (const [key, value] of Object.entries(this.formSpecs)) {
      const text = value === null || value === undefined ? '' : String(value).trim();
      if (text) out[key] = text;
    }
    return out;
  }

  // Kart başlığındaki sayaç: doldurulan alan / toplam alan
  filledCount(fields: ProductCardField[]): number {
    return fields.filter(f => this.isFilled(f)).length;
  }

  private isFilled(f: ProductCardField): boolean {
    switch (f.bind) {
      case 'name': return !!this.formName.trim();
      case 'unbrandedName': return !!this.formUnbrandedName.trim();
      case 'description': return !!this.formDescription.trim();
      case 'brand': return this.formBrandId !== null;
      case 'group': return this.groupId !== null;
      case 'system': return this.formSystemId !== null;
      case 'family': return this.formFamilyId !== null;
      case 'type': return this.typeId !== null;
      case 'version': return !!this.formVersion.trim();
      case 'status': return true;
      case 'countries': return this.formCountryIds.length > 0;
      case 'images': return this.totalImageCount > 0;
      default: return !!String(this.formSpecs[f.key] ?? '').trim();
    }
  }

  trackCard = (_: number, card: { title: string }) => card.title;
  trackField = (_: number, field: ProductCardField) => field.key;

  private showError(message: string) {
    this.formError = this.tsService.translate(message);
    this.activeTab = 'genel';
  }
}
