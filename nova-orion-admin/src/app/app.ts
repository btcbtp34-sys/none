import { Component, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { SsoLoginComponent } from './components/sso-login/sso-login.component';
import { AuthService } from './services/auth.service';
import { SiteGateService } from './services/site-gate.service';
import { ProjectService } from './services/project.service';
import { SiteGateComponent } from './components/site-gate/site-gate.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SsoLoginComponent, SiteGateComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  authService = inject(AuthService);
  gate = inject(SiteGateService);
  private projectService = inject(ProjectService);

  // Software Admin dışındaki kullanıcılar her zaman kendilerine atanan projede kalır
  private keepAssignedProject = effect(() => {
    if (!this.authService.isLoggedIn()) return;
    const assigned = this.authService.assignedProjectOf(this.authService.currentUser());
    if (assigned && this.projectService.currentProject().id !== assigned) this.projectService.setProject(assigned);
  });
  router = inject(Router);

  isBackofficeLoginRoute(): boolean {
    const path = typeof window !== 'undefined' ? window.location.pathname : this.router.url;
    if (path.startsWith('/frontend')) {
      return false;
    }
    return this.router.url === '/login' || !this.authService.isLoggedIn();
  }
}
