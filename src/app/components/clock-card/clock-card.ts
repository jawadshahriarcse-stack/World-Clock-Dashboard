import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { TimeService } from '../../services/time';
import { SettingsService } from '../../services/settings';

@Component({
  selector: 'app-clock-card',
  standalone: true,
  templateUrl: './clock-card.html',
  styleUrl: './clock-card.css'
})
export class ClockCard implements OnInit, OnDestroy {

  @Input() city = '';
  time = '';
  date = '';
  private intervalId: any;

  constructor(
    private timeService: TimeService,
    public settings: SettingsService
  ) {}

  ngOnInit() {
    this.updateTime();
    this.intervalId = setInterval(() => {
      this.updateTime();
    }, 1000);
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
 
  updateTime() {
    const now = new Date();
    this.formatTime(now);
    this.date = now.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  }

  formatTime(date: Date) {
    this.time = date.toLocaleTimeString('en-US', {
      hour12: !this.settings.is24Hour(),
      hour: '2-digit',
      minute: '2-digit',
      second: this.settings.showSeconds() ? '2-digit' : undefined
    });
  }
}