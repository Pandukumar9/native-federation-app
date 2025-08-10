import { Component, signal, Inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Update the import path to the correct module that exports LoggerService
// import { LoggerService } from '../../path-to-logger-service/logger.service';

@Component({
  selector: 'app-eeedept-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('eeedept');
  //  constructor(private logger: LoggerService) {}

  sayHello() {
    // this.logger.log('Hello from Remote!');
  }

count:any;
  // constructor(@Inject(LoggerService) private logger: LoggerService) {}

    logFromEEE() {
    // this.logger.log('Hello from EEE Dept Remote!');
    // this.count = this.logger.getCount();
  }
}
