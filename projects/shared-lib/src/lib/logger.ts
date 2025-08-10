import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Logger {
  private prefix = '[LoggerService]';

  log(message: string) {
    console.log(`${this.prefix} ${message}`);
  }
}
