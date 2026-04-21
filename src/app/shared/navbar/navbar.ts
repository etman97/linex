import { Component, EventEmitter, Output, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  private translate = inject(TranslateService);

  @Output() languageChange = new EventEmitter<'en' | 'ar'>();

  get currentLang(): 'en' | 'ar' {
    const lang = (this.translate.currentLang || this.translate.defaultLang || 'en') as 'en' | 'ar';
    return lang === 'ar' ? 'ar' : 'en';
  }

  setLanguage(lang: 'en' | 'ar'): void {
    this.languageChange.emit(lang);
  }
}
