import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';
import { ButtonComponent } from '../button/button.component';
import { LucideLogOut } from '@lucide/angular';

@Component({
  selector: 'app-header',
  imports: [LucideLogOut, RouterLink, ButtonComponent],
  templateUrl: 'header.component.html',
})
export class HeaderComponent {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
