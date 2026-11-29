import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(
      routes,
      // Remonte en haut à chaque navigation ; gère aussi les ancres #fragment.
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled',
      }),
    ),
    // Réhydrate les pages pré-rendues (SSG) sans les redessiner, et rejoue les
    // interactions (ex. clic sur un bouton) survenues pendant l'hydratation.
    provideClientHydration(withEventReplay()),
  ],
};
