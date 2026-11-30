import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  ReportService,
  ReportProject,
  ReportLine,
  ReportDimension,
  ReportFilters,
  ReportPeriodMode,
  ProjectStatus,
  LineSection,
  DETAIL_DIMENSIONS,
  LINE_SECTIONS,
  LINE_SECTION_LABELS,
  PROJECT_STATUSES,
  STATUS_LABELS,
  SUB_SYSTEM_LABELS,
  DESIGN_MODE_LABELS
} from '../../services/report.service';
import { PageTitleService } from '../../services/page-title.service';
import { TranslationService } from '../../services/translation.service';


type DetailFlag = 'noController' | 'r32Failed';

const FLAG_LABELS: Record<DetailFlag, string> = {
  noController: 'Kontrol cihazı yok',
  r32Failed: 'R32 kontrolü başarısız'
};

const PAGE_SIZE = 25;

// Raporlar > Detay: Yönetici Özeti'ndeki sayıların proje bazında dökümü. Her proje tek satırdır;
// satıra tıklanınca projede kullanılan iç/dış ünite, kumanda ve aksesuarlar ile çizim bilgileri açılır.
// Filtreler URL'de tutulur; Yönetici Özeti'ndeki bağlantılar buraya filtreli gelir
@Component({
  selector: 'app-rapor-detay',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './rapor-detay.component.html',
  styleUrls: ['../proje-tipleri/proje-tipleri.component.css', './rapor-detay.component.css']
})
export class RaporDetayComponent implements OnInit {
  reportService = inject(ReportService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  pageTitleService = inject(PageTitleService);
  tsService = inject(TranslationService);

  readonly dimensions = DETAIL_DIMENSIONS;
  readonly statuses = PROJECT_STATUSES;
  readonly sections = LINE_SECTIONS;
  readonly sectionLabels = LINE_SECTION_LABELS;

  filters: ReportFilters = {};
  status: ProjectStatus | 'ALL' = 'ALL';
  flag: DetailFlag | null = null;
  period: string | null = null;
  searchQuery = '';
  page = 1;
  expandedId: number | null = null;

  ngOnInit() {
    this.pageTitleService.setPage('Detay', 'Yönetici Özeti sayılarının proje bazında dökümü');
    this.route.queryParamMap.subscribe(params => {
      const filters: ReportFilters = {};
      this.dimensions.forEach(dim => {
        const value = params.get(dim);
        if (value) filters[dim] = value;
      });
      this.filters = filters;
      const status = params.get('status') as ProjectStatus | null;
      this.status = status && PROJECT_STATUSES.includes(status) ? status : 'ALL';
      const flag = params.get('flag') as DetailFlag | null;
      this.flag = flag && flag in FLAG_LABELS ? flag : null;
      this.period = params.get('period');
      this.page = 1;
      this.expandedId = null;
    });
  }

  // Filtreler URL'de tutulur: sayfa yenilense veya link paylaşılsa da aynı liste görünür
  private syncUrl(changes: Record<string, string | null>) {
    this.router.navigate([], { relativeTo: this.route, queryParams: changes, queryParamsHandling: 'merge', replaceUrl: true });
  }

  filterValue(dim: ReportDimension): string {
    return this.filters[dim] ?? 'ALL';
  }

  setFilter(dim: ReportDimension, value: string) {
    this.syncUrl({ [dim]: value === 'ALL' ? null : value });
  }

  setStatus(value: string) {
    this.syncUrl({ status: value === 'ALL' ? null : value });
  }

  clearPeriod() {
    this.syncUrl({ period: null });
  }

  clearFlag() {
    this.syncUrl({ flag: null });
  }

  clearFilters() {
    this.searchQuery = '';
    this.router.navigate([], { relativeTo: this.route, queryParams: {}, replaceUrl: true });
  }

  get hasFilters(): boolean {
    return Object.keys(this.filters).length > 0 || this.status !== 'ALL' || !!this.flag || !!this.period || !!this.searchQuery.trim();
  }

  private get periodMode(): ReportPeriodMode {
    return this.period?.length === 4 ? 'yearly' : 'monthly';
  }

  get periodLabel(): string {
    return this.period ? this.reportService.periodLabel(this.periodMode, this.period) : '';
  }

  get flagLabel(): string {
    return this.flag ? this.tsService.translate(FLAG_LABELS[this.flag]) : '';
  }

  statusLabel(status: ProjectStatus): string {
    return this.tsService.translate(STATUS_LABELS[status]);
  }

  // Proje düzeyindeki filtreler (Yönetici Özeti ile aynı mantık)
  private get projects(): ReportProject[] {
    return this.reportService.scopedProjects().filter(p => {
      if (!this.reportService.matches(p, this.filters)) return false;
      if (this.status !== 'ALL' && p.status !== this.status) return false;
      if (this.flag === 'noController' && p.controllers !== 0) return false;
      if (this.flag === 'r32Failed' && (p.r32RoomsNeedingVentilation !== null || p.status === 'won' || p.status === 'lost')) return false;
      if (this.period && !this.reportService.inPeriod(p, this.periodMode, this.period)) return false;
      return true;
    });
  }

  // Her proje tek satırdır; arama projedeki ürün adlarını da kapsar
  get rows(): ReportProject[] {
    const q = this.searchQuery.trim().toLowerCase();
    const projects = this.projects;
    return q ? projects.filter(p => this.searchText(p).includes(q)) : projects;
  }

  private searchText(p: ReportProject): string {
    const label = this.reportService.labelOf.bind(this.reportService);
    return [
      p.projectNumber, p.userCode, p.userName, p.projectCode, p.name, p.company, p.createdBy, p.city,
      p.countryCode, p.salesChannel, this.reportService.brandName(p),
      label('buildingType', String(p.projectTypeId)),
      label('system', String(p.systemId)),
      label('country', p.country),
      label('region', p.region),
      ...p.lines.map(l => l.productName)
    ].join(' ').toLowerCase();
  }

  productTypeName(line: ReportLine): string {
    return line.productTypeId ? this.reportService.productTypeName(line.productTypeId) : '-';
  }

  // Ürün kategorisi filtresi seçiliyse adet yalnız o kategorinin satırlarından sayılır (Yönetici Özeti ile aynı)
  private projectQuantity(p: ReportProject): number {
    const category = this.filters.productCategory;
    return p.lines.filter(l => !category || String(l.productGroupId) === category).reduce((sum, l) => sum + l.quantity, 0);
  }

  get totals(): { projects: number; quantity: number } {
    const rows = this.rows;
    return { projects: rows.length, quantity: rows.reduce((sum, p) => sum + this.projectQuantity(p), 0) };
  }

  sectionUnits(p: ReportProject, section: LineSection): number {
    return this.reportService.sectionUnits(p, section);
  }

  sectionLines(p: ReportProject, section: LineSection): ReportLine[] {
    return p.lines.filter(l => this.reportService.lineSection(l) === section);
  }

  toggle(p: ReportProject) {
    this.expandedId = this.expandedId === p.id ? null : p.id;
  }

  setPage(page: number) {
    this.page = page;
    this.expandedId = null;
  }

  subSystemLabel(p: ReportProject): string {
    return this.tsService.translate(SUB_SYSTEM_LABELS[p.subSystem]);
  }

  designModeLabel(p: ReportProject): string {
    return this.tsService.translate(DESIGN_MODE_LABELS[p.designMode]);
  }

  userTypeLabel(p: ReportProject): string {
    return this.tsService.translate(p.userType === 'internal' ? 'Dahili kullanıcı' : 'Harici kullanıcı');
  }

  get pageCount(): number {
    return Math.max(1, Math.ceil(this.rows.length / PAGE_SIZE));
  }

  get pageStart(): number {
    return (Math.min(this.page, this.pageCount) - 1) * PAGE_SIZE;
  }

  get pagedRows(): ReportProject[] {
    return this.rows.slice(this.pageStart, this.pageStart + PAGE_SIZE);
  }

  formatDate(iso: string): string {
    const locale = { tr: 'tr-TR', en: 'en-US', de: 'de-DE', fr: 'fr-FR' }[this.tsService.currentLang()] ?? 'en-US';
    return new Date(iso + 'T00:00:00').toLocaleDateString(locale, { day: 'numeric', month: 'numeric', year: 'numeric' });
  }

  formatDateTime(iso: string, time: string): string {
    return `${this.formatDate(iso)} ${time}`;
  }

  exportCsv() {
    this.reportService.downloadCsv('detay.csv', this.reportService.detailRows(this.rows, this.filters.productCategory));
  }

  // Getter'lar her kontrol turunda yeni nesne ürettiği için listeler anahtarla izlenir
  trackKey = (_: number, item: { key: string }) => item.key;
  trackProject = (_: number, p: ReportProject) => p.id;
  trackLine = (i: number, l: ReportLine) => `${l.productName}|${i}`;
}
