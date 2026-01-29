import { Component, signal, inject } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TranslatePipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'ngx';
  private translate = inject(TranslateService);

  useLanguage(language: string): void {
    this.translate.use(language);
  }

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const lang = params.get('lang') ?? 'en';
      this.translate.use(lang);
    });
  }
}
