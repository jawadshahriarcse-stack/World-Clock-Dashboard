import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class TimeService {
  constructor(private http: HttpClient) {}

  getTime(zone: string) {
    return this.http.get(`https://worldtimeapi.org/api/timezone/${zone}`);
  }
}