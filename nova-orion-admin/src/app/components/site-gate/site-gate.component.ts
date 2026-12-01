import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SiteGateService } from '../../services/site-gate.service';
import { TranslationService } from '../../services/translation.service';

// Uygulama açılırken gösterilen erişim kilidi ekranı
@Component({
  selector: 'app-site-gate',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './site-gate.component.html',
  styleUrl: './site-gate.component.css'
})
export class SiteGateComponent {
  gate = inject(SiteGateService);
  tsService = inject(TranslationService);

  username = '';
  password = '';
  showPassword = false;
  error = '';

  submit() {
    this.error = '';
    if (!this.username.trim() || !this.password) {
      this.error = 'Kullanıcı adı ve şifre giriniz.';
      return;
    }
    if (!this.gate.unlock(this.username, this.password)) {
      this.error = 'Kullanıcı adı veya şifre hatalı.';
      this.password = '';
    }
  }

  setLang(lang: string) {
    this.tsService.setLanguage(lang as any);
  }
}
