import { AfterViewInit, Component, HostListener } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [ HeaderComponent, FooterComponent, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements AfterViewInit {
  title = 'portfolio';
  isNearBottom = false;

  ngAfterViewInit(): void {
    this.updateScrollDirection();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateScrollDirection();
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    this.updateScrollDirection();
  }

  toggleScroll(): void {
    const targetTop = this.isNearBottom ? 0 : document.documentElement.scrollHeight;

    window.scrollTo({
      top: targetTop,
      behavior: 'smooth'
    });
  }

  private updateScrollDirection(): void {
    const viewportHeight = window.innerHeight;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const pageHeight = document.documentElement.scrollHeight;

    this.isNearBottom = scrollTop + viewportHeight >= pageHeight - 160;
  }
}
