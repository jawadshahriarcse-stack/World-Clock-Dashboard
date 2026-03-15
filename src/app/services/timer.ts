import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TimerService {
  
  stopwatch = signal(0);
  private stopwatchInterval: any = null;
  stopwatchRunning = signal(false);

  
  timer = signal(0);
  private timerInterval: any = null;
  timerRunning = signal(false);

  constructor() {}

  toggleStopwatch() {
    if (this.stopwatchRunning()) {
      this.pauseStopwatch();
    } else {
      this.startStopwatch();
    }
  }

  private startStopwatch() {
    if (this.stopwatchRunning()) {
      return;
    }
    this.stopwatchRunning.set(true);
    const start = Date.now() - this.stopwatch() * 1000;
    this.stopwatchInterval = setInterval(() => {
      const now = Date.now();
      this.stopwatch.set(Math.floor((now - start) / 1000));
    }, 200);
  }

  private pauseStopwatch() {
    this.stopwatchRunning.set(false);
    if (this.stopwatchInterval) {
      clearInterval(this.stopwatchInterval);
      this.stopwatchInterval = null;
    }
  }

  resetStopwatch() {
    this.pauseStopwatch();
    this.stopwatch.set(0);
  }

  
  startTimer(seconds: number) {
    if (seconds <= 0) {
      return;
    }
    this.timer.set(seconds);
    this.timerRunning.set(true);
    this.runTimer();
  }

  private runTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
    this.timerInterval = setInterval(() => {
      const remaining = this.timer() - 1;
      this.timer.set(remaining);
      if (remaining <= 0) {
        this.stopTimer();
        this.onTimerFinished();
      }
    }, 1000);
  }

  stopTimer() {
    this.timerRunning.set(false);
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  resetTimer() {
    this.stopTimer();
    this.timer.set(0);
  }

  get stopwatchDisplay(): string {
    const secs = this.stopwatch();
    const m = Math.floor(secs / 60) 
      .toString()
      .padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  get timerDisplay(): string {
    const secs = this.timer();
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  private onTimerFinished() {
    this.playSound();
    this.sendNotification('Timer finished');
  }

  private playSound() {
    const audioContext = new (window as any).AudioContext() ||
      new (window as any).webkitAudioContext();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    gain.gain.setValueAtTime(0.1, audioContext.currentTime);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  }

  private sendNotification(message: string) {
    if (!('Notification' in window)) {
      return;
    }
    if (Notification.permission === 'granted') {
      new Notification(message);
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then(p => {
        if (p === 'granted') {
          new Notification(message);
        }
      });
    }
  }
}
