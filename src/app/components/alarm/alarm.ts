import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlarmService, Alarm } from '../../services/alarm';
 
@Component({
  selector: 'app-alarm',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './alarm.html',
  styleUrl: './alarm.css'
})
export class AlarmComponent implements OnInit {
  newTime = '07:00';
  newLabel = 'Morning Alarm';
  showForm = false;
  timezones = ['UTC', 'Asia/Dhaka', 'Europe/Dublin', 'Asia/Kolkata', 'America/Los_Angeles'];
  selectedTimezone = 'UTC';

  constructor(public alarmService: AlarmService) {}

  ngOnInit() {}

  addAlarm() {
    if (this.newTime && this.newLabel.trim()) {
      this.alarmService.addAlarm(this.newTime, this.selectedTimezone, this.newLabel);
      this.newTime = '07:00';
      this.newLabel = 'Morning Alarm';
      this.showForm = false;
    }
  }

  deleteAlarm(id: string) {
    this.alarmService.deleteAlarm(id);
  }

  toggleAlarm(id: string) {
    this.alarmService.toggleAlarm(id);
  }

  stopAlarm() {
    this.alarmService.stopAlarm();
  }
}
