import { Component, inject, OnInit } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { ProfileSetupModalComponent } from './layout/auth/profile-setup-modal.component';
import { LogoutConfirmComponent } from './layout/auth/logout-confirm.component';
import { MarketService } from './core/services/market.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ProfileSetupModalComponent, LogoutConfirmComponent],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  private readonly market = inject(MarketService);
  private readonly title = inject(Title);
  private readonly document = inject(DOCUMENT);

  ngOnInit(): void {
    this.title.setTitle(this.market.copy.pageTitle);
    this.setFavicon(this.market.brand.favicon);
  }

  private setFavicon(href: string): void {
    let link = this.document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/x-icon';
      this.document.head.appendChild(link);
    }
    link.href = href;
  }
}
