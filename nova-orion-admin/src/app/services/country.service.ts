import { Injectable, signal } from '@angular/core';

export interface CountryItem {
  id: number;
  code: string;
  name: string;
  region: string;
  state?: string;
  defaultLang: string;
  usedLanguages: string[];
  timezone: string;
  status: 'Aktif' | 'Pasif';
}

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private countriesList = signal<CountryItem[]>([
    { id: 1, code: 'TR', name: 'Türkiye', region: 'Avrupa', defaultLang: 'Türkçe (TR)', usedLanguages: ['Türkçe'], timezone: 'Europe/Istanbul', status: 'Aktif' },
    { id: 2, code: 'DE', name: 'Almanya', region: 'Avrupa', defaultLang: 'Deutsch (DE)', usedLanguages: ['Deutsch'], timezone: 'Europe/Berlin', status: 'Aktif' },
    { id: 3, code: 'GB', name: 'Birleşik Krallık', region: 'Avrupa', defaultLang: 'English (EN)', usedLanguages: ['English'], timezone: 'Europe/London', status: 'Aktif' },
    { id: 4, code: 'FR', name: 'Fransa', region: 'Avrupa', defaultLang: 'Français (FR)', usedLanguages: ['Français'], timezone: 'Europe/Paris', status: 'Aktif' },
    { id: 5, code: 'US', name: 'Amerika Birleşik Devletleri', region: 'Kuzey Amerika', state: 'California', defaultLang: 'English (EN)', usedLanguages: ['English', 'Español'], timezone: 'America/New_York', status: 'Aktif' },
    { id: 6, code: 'JP', name: 'Japonya', region: 'Asya Pasifik', defaultLang: 'English (EN)', usedLanguages: ['English'], timezone: 'Asia/Tokyo', status: 'Aktif' },
    { id: 7, code: 'IT', name: 'İtalya', region: 'Avrupa', defaultLang: 'IT', usedLanguages: ['IT'], timezone: 'Europe/Rome', status: 'Aktif' },
    { id: 8, code: 'ES', name: 'İspanya', region: 'Avrupa', defaultLang: 'Español (ES)', usedLanguages: ['Español'], timezone: 'Europe/Madrid', status: 'Aktif' },
    { id: 9, code: 'NL', name: 'Hollanda', region: 'Avrupa', defaultLang: 'English (EN)', usedLanguages: ['English'], timezone: 'Europe/Amsterdam', status: 'Aktif' },
    // Kuzey Amerika (NA)
    { id: 22, code: 'CA', name: 'Kanada', region: 'Kuzey Amerika', state: 'Ontario', defaultLang: 'English (EN)', usedLanguages: ['English', 'Français'], timezone: 'America/Toronto', status: 'Aktif' },
    // Latin Amerika (LATAM)
    { id: 23, code: 'MX', name: 'Meksika', region: 'Latin Amerika', defaultLang: 'Español (ES)', usedLanguages: ['Español'], timezone: 'America/Mexico_City', status: 'Aktif' },
    { id: 24, code: 'BR', name: 'Brezilya', region: 'Latin Amerika', defaultLang: 'English (EN)', usedLanguages: ['English'], timezone: 'America/Sao_Paulo', status: 'Aktif' },
    { id: 25, code: 'AR', name: 'Arjantin', region: 'Latin Amerika', defaultLang: 'Español (ES)', usedLanguages: ['Español'], timezone: 'America/Argentina/Buenos_Aires', status: 'Aktif' },
    { id: 26, code: 'CL', name: 'Şili', region: 'Latin Amerika', defaultLang: 'Español (ES)', usedLanguages: ['Español'], timezone: 'America/Santiago', status: 'Aktif' },
    { id: 27, code: 'CO', name: 'Kolombiya', region: 'Latin Amerika', defaultLang: 'Español (ES)', usedLanguages: ['Español'], timezone: 'America/Bogota', status: 'Aktif' },
    // Asya Pasifik (APAC)
    { id: 16, code: 'CN', name: 'Çin', region: 'Asya Pasifik', defaultLang: 'English (EN)', usedLanguages: ['English'], timezone: 'Asia/Shanghai', status: 'Aktif' },
    { id: 17, code: 'KR', name: 'Güney Kore', region: 'Asya Pasifik', defaultLang: 'English (EN)', usedLanguages: ['English'], timezone: 'Asia/Seoul', status: 'Aktif' },
    { id: 18, code: 'AU', name: 'Avustralya', region: 'Asya Pasifik', defaultLang: 'English (EN)', usedLanguages: ['English'], timezone: 'Australia/Sydney', status: 'Aktif' },
    { id: 19, code: 'SG', name: 'Singapur', region: 'Asya Pasifik', defaultLang: 'English (EN)', usedLanguages: ['English'], timezone: 'Asia/Singapore', status: 'Aktif' },
    { id: 20, code: 'IN', name: 'Hindistan', region: 'Asya Pasifik', defaultLang: 'English (EN)', usedLanguages: ['English'], timezone: 'Asia/Kolkata', status: 'Aktif' },
    { id: 21, code: 'TH', name: 'Tayland', region: 'Asya Pasifik', defaultLang: 'English (EN)', usedLanguages: ['English'], timezone: 'Asia/Bangkok', status: 'Aktif' },
    // Orta Doğu ve Afrika (MEA)
    { id: 10, code: 'AE', name: 'Birleşik Arap Emirlikleri', region: 'Orta Doğu ve Afrika', defaultLang: 'English (EN)', usedLanguages: ['English'], timezone: 'Asia/Dubai', status: 'Aktif' },
    { id: 11, code: 'SA', name: 'Suudi Arabistan', region: 'Orta Doğu ve Afrika', defaultLang: 'English (EN)', usedLanguages: ['English'], timezone: 'Asia/Riyadh', status: 'Aktif' },
    { id: 12, code: 'QA', name: 'Katar', region: 'Orta Doğu ve Afrika', defaultLang: 'English (EN)', usedLanguages: ['English'], timezone: 'Asia/Qatar', status: 'Aktif' },
    { id: 13, code: 'EG', name: 'Mısır', region: 'Orta Doğu ve Afrika', defaultLang: 'English (EN)', usedLanguages: ['English'], timezone: 'Africa/Cairo', status: 'Aktif' },
    { id: 14, code: 'ZA', name: 'Güney Afrika', region: 'Orta Doğu ve Afrika', defaultLang: 'English (EN)', usedLanguages: ['English'], timezone: 'Africa/Johannesburg', status: 'Aktif' },
    { id: 15, code: 'MA', name: 'Fas', region: 'Orta Doğu ve Afrika', defaultLang: 'Français (FR)', usedLanguages: ['Français'], timezone: 'Africa/Casablanca', status: 'Aktif' },
  ]);

  countries = this.countriesList.asReadonly();

  addCountry(country: Omit<CountryItem, 'id'>) {
    const current = this.countriesList();
    const newId = current.length > 0 ? Math.max(...current.map(c => c.id)) + 1 : 1;
    this.countriesList.set([...current, { ...country, id: newId }]);
  }

  updateCountry(id: number, updated: Partial<CountryItem>) {
    this.countriesList.set(
      this.countriesList().map(c => 
        c.id === id ? { ...c, ...updated } : c
      )
    );
  }

  deleteCountry(id: number) {
    this.countriesList.set(this.countriesList().filter(c => c.id !== id));
  }

  toggleStatus(id: number) {
    this.countriesList.set(this.countriesList().map(c => 
      c.id === id ? { ...c, status: c.status === 'Aktif' ? 'Pasif' : 'Aktif' } : c
    ));
  }

  getCountriesByRegion(regionName: string): CountryItem[] {
    return this.countriesList().filter(c => c.region.toLowerCase() === regionName.toLowerCase());
  }
}
