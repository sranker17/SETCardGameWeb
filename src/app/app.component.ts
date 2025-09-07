import { Component } from '@angular/core';
import { GlobalHttpErrorHandler } from './services/global-http-error-handler.service';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'web';
  // Inject the global HTTP error handler to activate the interceptor
  constructor(private _globalHttpErrorHandler: GlobalHttpErrorHandler) {}
}
