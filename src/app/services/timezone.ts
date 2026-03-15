import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError } from 'rxjs';
import { of } from 'rxjs';

export interface TimezoneData {
  timezone: string;
  country: string;
  capital: string;
}

@Injectable({ providedIn: 'root' })
export class TimezoneService {
  private timezoneList: TimezoneData[] = [];
  private readonly TIMEZONE_API = 'https://worldtimeapi.org/api/timezones';

  constructor(private http: HttpClient) {}

  //Fetches all timezones from the API
  getAllTimezones(): Observable<string[]> {
    return this.http.get<string[]>(this.TIMEZONE_API).pipe(
      catchError(() => {
       
        return of(this.getDefaultTimezones());
      })
    );
  }

  // Fetches timezones and maps them to city data
  getCountryCities(): Observable<Array<{ name: string; zone: string; time: Date }>> {
    return this.getAllTimezones().pipe(
      map(timezones => {
        const countryMap = this.buildCountryMap();
        
        // Group timezones by country and pick the main one
        const countries = new Map<string, string>();
        
        timezones.forEach(tz => {
          const countryData = countryMap[tz];
          if (countryData) {
            const countryName = countryData.country;
            if (!countries.has(countryName)) {
              countries.set(countryName, tz);
            }
          }
        });

        // Convert map to array of cities
        return Array.from(countries.entries()).map(([country, timezone]) => ({
          name: country,
          zone: timezone,
          time: new Date()
        }));
      })
    );
  }

 
  private buildCountryMap(): { [key: string]: { country: string; capital: string } } {
    const countryMap: { [key: string]: { country: string; capital: string } } = {
      'Africa/Johannesburg': { country: 'South Africa', capital: 'Pretoria' },
      'Africa/Cairo': { country: 'Egypt', capital: 'Cairo' },
      'Africa/Lagos': { country: 'Nigeria', capital: 'Lagos' },
      'Africa/Nairobi': { country: 'Kenya', capital: 'Nairobi' },
      'Africa/Algiers': { country: 'Algeria', capital: 'Algiers' },
      'Africa/Casablanca': { country: 'Morocco', capital: 'Rabat' },
      'Africa/Tunis': { country: 'Tunisia', capital: 'Tunis' },
      'Africa/Accra': { country: 'Ghana', capital: 'Accra' },
      'Africa/Harare': { country: 'Zimbabwe', capital: 'Harare' },
      'Africa/Lusaka': { country: 'Zambia', capital: 'Lusaka' },
      'Africa/Addis_Ababa': { country: 'Ethiopia', capital: 'Addis Ababa' },
      'Africa/Dar_es_Salaam': { country: 'Tanzania', capital: 'Dar es Salaam' },
      'Africa/Kampala': { country: 'Uganda', capital: 'Kampala' },

      'Asia/Tokyo': { country: 'Japan', capital: 'Tokyo' },
      'Asia/Bangkok': { country: 'Thailand', capital: 'Bangkok' },
      'Asia/Hong_Kong': { country: 'Hong Kong', capital: 'Hong Kong' },
      'Asia/Singapore': { country: 'Singapore', capital: 'Singapore' },
      'Asia/Shanghai': { country: 'China', capital: 'Beijing' },
      'Asia/Seoul': { country: 'South Korea', capital: 'Seoul' },
      'Asia/Manila': { country: 'Philippines', capital: 'Manila' },
      'Asia/Jakarta': { country: 'Indonesia', capital: 'Jakarta' },
      'Asia/Kuala_Lumpur': { country: 'Malaysia', capital: 'Kuala Lumpur' },
      'Asia/Kolkata': { country: 'India', capital: 'New Delhi' },
      'Asia/Dhaka': { country: 'Bangladesh', capital: 'Dhaka' },
      'Asia/Islamabad': { country: 'Pakistan', capital: 'Islamabad' },
      'Asia/Dubai': { country: 'United Arab Emirates', capital: 'Abu Dhabi' },
      'Asia/Beirut': { country: 'Lebanon', capital: 'Beirut' },
      'Asia/Jerusalem': { country: 'Israel', capital: 'Jerusalem' },
      'Asia/Tehran': { country: 'Iran', capital: 'Tehran' },
      'Asia/Baghdad': { country: 'Iraq', capital: 'Baghdad' },
      'Asia/Riyadh': { country: 'Saudi Arabia', capital: 'Riyadh' },
      'Asia/Ho_Chi_Minh': { country: 'Vietnam', capital: 'Hanoi' },
      'Asia/Kathmandu': { country: 'Nepal', capital: 'Kathmandu' },

      'Europe/London': { country: 'United Kingdom', capital: 'London' },
      'Europe/Paris': { country: 'France', capital: 'Paris' },
      'Europe/Berlin': { country: 'Germany', capital: 'Berlin' },
      'Europe/Madrid': { country: 'Spain', capital: 'Madrid' },
      'Europe/Rome': { country: 'Italy', capital: 'Rome' },
      'Europe/Amsterdam': { country: 'Netherlands', capital: 'Amsterdam' },
      'Europe/Moscow': { country: 'Russia', capital: 'Moscow' },
      'Europe/Istanbul': { country: 'Turkey', capital: 'Istanbul' },
      'Europe/Athens': { country: 'Greece', capital: 'Athens' },
      'Europe/Prague': { country: 'Czech Republic', capital: 'Prague' },
      'Europe/Budapest': { country: 'Hungary', capital: 'Budapest' },
      'Europe/Warsaw': { country: 'Poland', capital: 'Warsaw' },
      'Europe/Stockholm': { country: 'Sweden', capital: 'Stockholm' },
      'Europe/Copenhagen': { country: 'Denmark', capital: 'Copenhagen' },
      'Europe/Oslo': { country: 'Norway', capital: 'Oslo' },
      'Europe/Dublin': { country: 'Ireland', capital: 'Dublin' },
      'Europe/Zurich': { country: 'Switzerland', capital: 'Bern' },
      'Europe/Vienna': { country: 'Austria', capital: 'Vienna' },
      'Europe/Brussels': { country: 'Belgium', capital: 'Brussels' },
      'Europe/Belgrade': { country: 'Serbia', capital: 'Belgrade' },
      'Europe/Bucharest': { country: 'Romania', capital: 'Bucharest' },
      'Europe/Sofia': { country: 'Bulgaria', capital: 'Sofia' },
      'Europe/Lisbon': { country: 'Portugal', capital: 'Lisbon' },

      'America/New_York': { country: 'United States (ET)', capital: 'New York' },
      'America/Chicago': { country: 'United States (CT)', capital: 'Chicago' },
      'America/Denver': { country: 'United States (MT)', capital: 'Denver' },
      'America/Los_Angeles': { country: 'United States (PT)', capital: 'Los Angeles' },
      'America/Anchorage': { country: 'United States (Alaska)', capital: 'Anchorage' },
      'Pacific/Honolulu': { country: 'United States (Hawaii)', capital: 'Honolulu' },
      'America/Toronto': { country: 'Canada', capital: 'Ottawa' },
      'America/Guatemala': { country: 'Guatemala', capital: 'Guatemala City' },
      'America/Belmopan': { country: 'Belize', capital: 'Belmopan' },
      'America/El_Salvador': { country: 'El Salvador', capital: 'San Salvador' },
      'America/Tegucigalpa': { country: 'Honduras', capital: 'Tegucigalpa' },
      'America/Managua': { country: 'Nicaragua', capital: 'Managua' },
      'America/Costa_Rica': { country: 'Costa Rica', capital: 'San José' },
      'America/Panama': { country: 'Panama', capital: 'Panama City' },
      'America/Havana': { country: 'Cuba', capital: 'Havana' },
      'America/Santo_Domingo': { country: 'Dominican Republic', capital: 'Santo Domingo' },
      'America/Puerto_Rico': { country: 'Puerto Rico', capital: 'San Juan' },
      'America/Jamaica': { country: 'Jamaica', capital: 'Kingston' },
      'America/Bogota': { country: 'Colombia', capital: 'Bogotá' },
      'America/Ecuador': { country: 'Ecuador', capital: 'Quito' },
      'America/Lima': { country: 'Peru', capital: 'Lima' },
      'America/La_Paz': { country: 'Bolivia', capital: 'La Paz' },
      'America/Santiago': { country: 'Chile', capital: 'Santiago' },
      'America/Buenos_Aires': { country: 'Argentina', capital: 'Buenos Aires' },
      'America/Montevideo': { country: 'Uruguay', capital: 'Montevideo' },
      'America/Caracas': { country: 'Venezuela', capital: 'Caracas' },
      'America/Paramaribo': { country: 'Suriname', capital: 'Paramaribo' },
      'America/Cayenne': { country: 'French Guiana', capital: 'Cayenne' },
      'America/Brasilia': { country: 'Brazil', capital: 'Brasília' },

      'Australia/Sydney': { country: 'Australia', capital: 'Sydney' },
      'Australia/Melbourne': { country: 'Australia (VIC)', capital: 'Melbourne' },
      'Australia/Adelaide': { country: 'Australia (SA)', capital: 'Adelaide' },
      'Australia/Perth': { country: 'Australia (WA)', capital: 'Perth' },
      'Australia/Brisbane': { country: 'Australia (QLD)', capital: 'Brisbane' },
      'Australia/Hobart': { country: 'Australia (TAS)', capital: 'Hobart' },
      'Australia/Darwin': { country: 'Australia (NT)', capital: 'Darwin' },
      'Pacific/Auckland': { country: 'New Zealand', capital: 'Auckland' },
      'Pacific/Fiji': { country: 'Fiji', capital: 'Suva' },
      'Pacific/Tongatapu': { country: 'Tonga', capital: 'Nuku\'alofa' },
      'Pacific/Apia': { country: 'Samoa', capital: 'Apia' },
      'Pacific/Guam': { country: 'Guam', capital: 'Hagatna' },
      'Pacific/Palau': { country: 'Palau', capital: 'Ngerulmud' },
    };

    return countryMap;
  }

  private getDefaultTimezones(): string[] {
    return [
      'Africa/Johannesburg', 'Africa/Cairo', 'Africa/Lagos', 'Africa/Nairobi',
      'Asia/Tokyo', 'Asia/Bangkok', 'Asia/Hong_Kong', 'Asia/Singapore','Asia/Dhaka',
      'Asia/Shanghai', 'Asia/Seoul', 'Asia/Manila', 'Asia/Jakarta',
      'Asia/Kolkata',  'Asia/Islamabad', 'Asia/Dubai',
      'Europe/London', 'Europe/Paris', 'Europe/Berlin', 'Europe/Madrid',
      'Europe/Rome', 'Europe/Amsterdam', 'Europe/Moscow',
      'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
      'America/Toronto', 'America/Mexico_City', 'America/Bogota', 'America/Lima',
      'America/Buenos_Aires', 'America/Caracas',
      'Australia/Sydney', 'Australia/Melbourne', 'Australia/Perth',
      'Pacific/Auckland'
    ];
  }
}
