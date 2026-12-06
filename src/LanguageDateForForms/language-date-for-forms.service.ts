import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LanguageDateForFormsService {
  private languageEnglish: boolean;
  private lastDate: Date | null;
  constructor() { 
    this.languageEnglish = true;
    this.lastDate = new Date();
    this.lastDate.setDate(this.lastDate.getDate() + 365);
  }

  setLanguageEnglish(isEnglish: boolean): void {

    this.languageEnglish = isEnglish;
  }

  getLanguageEnglish(): boolean {
    return this.languageEnglish;
  }

  setLastDate(date: Date): void {
    this.lastDate = date;
  }

  getLastDate(): Date | null {
    return this.lastDate;
  }
  
  howManyDaysPast(date: Date): number | null {
    if (this.lastDate === null) {
      return null;
    }

    const currentDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const deadlineDate = new Date(
      this.lastDate.getFullYear(),
      this.lastDate.getMonth(),
      this.lastDate.getDate()
    );

    if (currentDate <= deadlineDate) {
      return null;
    }

    const timeDiff = currentDate.getTime() - deadlineDate.getTime();
    return Math.floor(timeDiff / (1000 * 3600 * 24));
  }
}
