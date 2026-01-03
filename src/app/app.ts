import { Component, signal } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Header } from './shared/components/header/header';
import { AuthService } from './core/auth/services/auth.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('elearning-frontend');
  showHeader = signal(false);

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    // Show header only when authenticated
    this.authService.currentUser$.subscribe(user => {
      this.showHeader.set(user !== null);
    });
  }
}
