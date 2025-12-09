import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { UserPreferencesService } from './services/user-preferences.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-root',
  imports: [JsonPipe],
  templateUrl: './app.html',
})
export class App {
  theme = signal('light');
  fontSize = signal(14);

  storedPrefs = signal<any | null>(null);

  constructor(private prefs: UserPreferencesService) {}

  save() {
    const data = {
      theme: this.theme(),
      fontSize: this.fontSize()
    };

    this.prefs.savePreferences(data).subscribe(() => {
      console.log('Preferencias guardadas');
    });
  }

  load() {
  this.prefs.getPreferences().subscribe((data) => {
    this.storedPrefs.set(data ?? null);
    console.log('Cargado:', data);
  });
}


  clear() {
    this.prefs.clearPreferences().subscribe(() => {
      this.storedPrefs.set(null);
    });
  }
}
