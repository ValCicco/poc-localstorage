import { Injectable } from '@angular/core';
import { StorageMap } from '@ngx-pwa/local-storage';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserPreferencesService {

  constructor(private storage: StorageMap) {}

  savePreferences(prefs: any): Observable<void> {
    return this.storage.set('preferences', prefs);
  }

    getPreferences(): Observable<any> {
  return this.storage.get('preferences');
}


  clearPreferences(): Observable<void> {
    return this.storage.delete('preferences');
  }
}
