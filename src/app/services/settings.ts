import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {

  theme = signal<'light' | 'dark' | 'green' | 'blue' | 'purple' | 'orange'>('light');
  is24Hour = signal(true);
  showSeconds = signal(true);
  showSettings = signal(false);

  toggleTheme(theme: 'light' | 'dark' | 'green' | 'blue' | 'purple' | 'orange') {
    this.theme.set(theme);
  }

  toggleFormat() {
    this.is24Hour.set(!this.is24Hour());
  }

  toggleSeconds() {
    this.showSeconds.set(!this.showSeconds());
  }

  toggleSettingsModal() {
    this.showSettings.set(!this.showSettings());
  }
}