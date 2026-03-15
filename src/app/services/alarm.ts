import { Injectable, signal } from '@angular/core';

export interface Alarm {
  id: string;
  time: string;
  timezone: string;
  enabled: boolean;
  label: string;
}

@Injectable({
  providedIn: 'root'
})
export class AlarmService {
  alarms = signal<Alarm[]>([]);
  isAlarmRinging = signal(false);
  currentAlarmLabel = signal('');
  private audioContext: AudioContext | null = null;
  private oscillator: OscillatorNode | null = null;
  private gain: GainNode | null = null;
  private lastTriggered: { [key: string]: number } = {};
  
  constructor() {
    this.loadAlarms();
    this.checkAlarms();
  }

  addAlarm(time: string, timezone: string, label: string) {
    const newAlarm: Alarm = {
      id: Date.now().toString(),
      time,
      timezone,
      enabled: true,
      label
    };
    this.alarms.set([...this.alarms(), newAlarm]);
    this.saveAlarms();
  }

  deleteAlarm(id: string) {
    this.alarms.set(this.alarms().filter(alarm => alarm.id !== id));
    this.saveAlarms();
  }

  toggleAlarm(id: string) {
    const updated = this.alarms().map(alarm =>
      alarm.id === id ? { ...alarm, enabled: !alarm.enabled } : alarm
    );
    this.alarms.set(updated);
    this.saveAlarms();
  }

  private checkAlarms() {
    setInterval(() => {
      const now = new Date();

      this.alarms().forEach(alarm => {
        if (!alarm.enabled) {
          return;
        }

       
        const local = new Date(
          now.toLocaleString('en-US', { timeZone: alarm.timezone })
        );
        const currentTime = `${String(local.getHours()).padStart(2, '0')}:${String(
          local.getMinutes()
        ).padStart(2, '0')}`;

        if (alarm.time === currentTime) {
          this.triggerAlarm(alarm);
        }
      });
    }, 1000); 
  }

  private triggerAlarm(alarm: Alarm) {
    const now = Date.now();
    const key = `${alarm.time}-${alarm.timezone}`;
    if (this.isAlarmRinging() || (this.lastTriggered[key] && now - this.lastTriggered[key] < 60000)) {
      return; 
    }

    this.isAlarmRinging.set(true);
    this.currentAlarmLabel.set(alarm.label);
    this.lastTriggered[key] = now;
    // Play sound
    this.playAlarmSound();
   
    setTimeout(() => this.stopAlarm(), 60000);
  }

  stopAlarm() {
    this.isAlarmRinging.set(false);
    this.currentAlarmLabel.set('');
    // Stop the audio
    if (this.oscillator) {
      this.oscillator.stop();
      this.oscillator = null;
    }
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
    this.gain = null;
  }

  private playAlarmSound() {
    
    this.audioContext = new (window as any).AudioContext() || new (window as any).webkitAudioContext();
    if (!this.audioContext) {
      console.warn('Web Audio API not supported');
      return;
    }

    this.oscillator = this.audioContext.createOscillator();
    this.gain = this.audioContext.createGain();

    this.oscillator.connect(this.gain);
    this.gain.connect(this.audioContext.destination);

    this.oscillator.frequency.value = 800;
    this.gain.gain.setValueAtTime(0.1, this.audioContext.currentTime);

    this.oscillator.start(this.audioContext.currentTime);
    this.oscillator.stop(this.audioContext.currentTime + 60); 
  }

  private saveAlarms() {
    localStorage.setItem('alarms', JSON.stringify(this.alarms()));
  }

  private loadAlarms() {
    const saved = localStorage.getItem('alarms');
    if (saved) {
      this.alarms.set(JSON.parse(saved));
    }
  }
}
