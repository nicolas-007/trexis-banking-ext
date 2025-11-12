import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { appRoutes } from './app.routes';

function timeGreeting(now = new Date()): string {
  const h = now.getHours();
  if (h < 12) return 'Good morning,';
  if (h < 18) return 'Good afternoon,';
  return 'Good evening,';
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(appRoutes)
  ],
};
