
import { Component, OnInit, OnDestroy, ChangeDetectorRef, effect, NgZone } from '@angular/core'; 
import { DatePipe, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { interval, Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { SettingsService } from './services/settings';
import { TimezoneService } from './services/timezone';
import { TimerService } from './services/timer';
import { Bookmarks } from './components/bookmarks/bookmarks';
import { Notes } from './components/notes/notes';
import { AlarmComponent } from './components/alarm/alarm';

interface City {
  name: string;
  zone: string;
  time: Date;
}
 
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  standalone: true,

  imports: [DatePipe, CommonModule, FormsModule, Bookmarks, Notes, AlarmComponent] 
})
export class App implements OnInit, OnDestroy {

  cities: City[] = [];
  filteredCities: City[] = [];
  searchQuery: string = '';
  featuredCity: City | null = null; 
  
  showNotes = false;
  showBookmarks = false;
  showAlarms = false;
  showTimer = false;            
  userNotes = ''; 
  
  quotes: string[] = [];
  currentQuoteIndex = 0;
  currentQuote = '';
  newQuote = '';
  showQuoteForm = false;
  showQuotesPanel = false;
  
  // Observable for real-time clock updates
  clockTick$: Observable<number> = interval(1000).pipe(
    startWith(0),
    map(() => Date.now())
  );
  
  private intervalId: any = null;

  constructor(
    public settings: SettingsService, 
    private cdr: ChangeDetectorRef,
    private timezoneService: TimezoneService,
    private ngZone: NgZone,
    public timerService: TimerService
  ) {
    effect(() => {
      document.body.className = this.settings.theme();
    });
  }

  ngOnInit() {
    // Load all countries and timezones automatically
    this.timezoneService.getCountryCities().subscribe({
      next: (cities) => {
       
        this.cities = cities.sort((a, b) => a.name.localeCompare(b.name));
        this.filteredCities = this.cities;
        if (this.cities.length > 0) {
          this.featuredCity = this.cities[0];
        }
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load timezones:', err);
        // If all fails, use a basic set of major cities
        this.cities = this.getDefaultCities().sort((a, b) => a.name.localeCompare(b.name));
        this.filteredCities = this.cities;
        if (this.cities.length > 0) {
          this.featuredCity = this.cities[0];
        }
      }
    });
    this.loadQuotes();
  }

  ngOnDestroy() {
  }

 
  private getDefaultCities(): City[] {
    return [
      { name: 'United States (ET)', zone: 'America/New_York', time: new Date() },
      { name: 'United Kingdom', zone: 'Europe/London', time: new Date() },
      { name: 'Japan', zone: 'Asia/Tokyo', time: new Date() },
      { name: 'Australia', zone: 'Australia/Sydney', time: new Date() },
      { name: 'India', zone: 'Asia/Kolkata', time: new Date() },
      { name: 'Brazil', zone: 'America/Brasilia', time: new Date() },
      { name: 'Germany', zone: 'Europe/Berlin', time: new Date() },
      { name: 'Singapore', zone: 'Asia/Singapore', time: new Date() },
      { name: 'Canada', zone: 'America/Toronto', time: new Date() },
      { name: 'Thailand', zone: 'Asia/Bangkok', time: new Date() }
    ];
  }

  setFeatured(city: City) {
    this.featuredCity = city;
  }

 
  filterCities(query: string) {
    this.searchQuery = query;
    if (!query.trim()) {
      this.filteredCities = this.cities;
    } else {
      const lowerQuery = query.toLowerCase();
      this.filteredCities = this.cities.filter(city =>
        city.name.toLowerCase().includes(lowerQuery) ||
        city.zone.toLowerCase().includes(lowerQuery)
      );
    }
    this.cdr.markForCheck();
  }

  
  toggleNotes() {
    this.showNotes = !this.showNotes;
    this.showBookmarks = false; 
  }

  toggleBookmarks() {
    this.showBookmarks = !this.showBookmarks;
    this.showNotes = false; 
  }

  toggleAlarms() {
    this.showAlarms = !this.showAlarms;
    this.showNotes = false;
    this.showBookmarks = false;
    this.showTimer = false;
    this.settings.showSettings.set(false);
  }

  closeAllModals() {
    this.showAlarms = false;
    this.showBookmarks = false;
    this.showNotes = false;
    this.showTimer = false;
    this.settings.showSettings.set(false);
  }

  toggleSettings() {
    this.settings.toggleSettingsModal();
  }

  toggleTimer() {
    this.showTimer = !this.showTimer;
    this.showNotes = false;
    this.showBookmarks = false;
    this.showAlarms = false;
    this.settings.showSettings.set(false);
  }

  toggleTheme(theme: 'light' | 'dark' | 'green' | 'blue' | 'purple' | 'orange') {
    this.settings.toggleTheme(theme);
  }

  toggleFormat() {
    this.settings.toggleFormat();
  }

  toggleSeconds() {
    this.settings.toggleSeconds();
  }

  getTimeFormat(): string {
    if (!this.featuredCity) {
      return '--:--';
    }
    
    // Calculate current time for the featured city's timezone - always fresh
    const now = new Date();
    const currentTime = new Date(now.toLocaleString('en-US', { timeZone: this.featuredCity.zone }));
    
    const options: any = {
      hour: '2-digit',
      minute: '2-digit',
      hour12: !this.settings.is24Hour()
    };
    
    if (this.settings.showSeconds()) {
      options.second = '2-digit';
    }
    
    return currentTime.toLocaleString('en-US', options);
  }

  saveNote() {
    localStorage.setItem('userNotes', this.userNotes);
  }
  timerMinutes = 0;
  timerSeconds = 0;

  addQuote() {
    if (this.newQuote.trim()) {
      this.quotes.push(this.newQuote);
      this.newQuote = '';
      this.showQuoteForm = false;
      this.currentQuoteIndex = this.quotes.length - 1;
      this.updateCurrentQuote();
      this.saveQuotes();
    }
  }

  deleteQuote(index: number) {
    this.quotes.splice(index, 1);
    if (this.currentQuoteIndex >= this.quotes.length && this.currentQuoteIndex > 0) {
      this.currentQuoteIndex--;
    }
    this.updateCurrentQuote();
    this.saveQuotes();
  }

  nextQuote() {
    if (this.quotes.length > 0) {
      this.currentQuoteIndex = (this.currentQuoteIndex + 1) % this.quotes.length;
      this.updateCurrentQuote();
    }
  }

  private updateCurrentQuote() {
    if (this.quotes.length > 0) {
      this.currentQuote = this.quotes[this.currentQuoteIndex];
    }
  }

  private saveQuotes() {
    localStorage.setItem('quotes', JSON.stringify(this.quotes));
  }

  private loadQuotes() {
    const savedQuotes = localStorage.getItem('quotes');
    if (savedQuotes) {
      this.quotes = JSON.parse(savedQuotes);
      this.updateCurrentQuote();
    }
  }
}