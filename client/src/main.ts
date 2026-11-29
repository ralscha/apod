import { Workbox } from 'workbox-window';
import { provideRouter, RouteReuseStrategy, Routes, withHashLocation } from '@angular/router';
import { bootstrapApplication } from '@angular/platform-browser';
import { HomeComponent } from './app/home/home.component';
import { AppComponent } from './app/app.component';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  {
    path: 'detail/:date',
    loadComponent: () => import('./app/detail/detail.component').then((m) => m.DetailComponent),
  },
  {
    path: 'full/:date',
    loadComponent: () => import('./app/full/full.component').then((m) => m.FullComponent),
  },
  { path: '**', redirectTo: '/home' },
];

function loadServiceWorker(): void {
  if ('serviceWorker' in navigator) {
    const wb = new Workbox('service-worker.js');
    wb.register().catch((error) => {
      console.error('Service worker registration failed.', error);
    });
  }
}

bootstrapApplication(AppComponent, {
  providers: [
    provideIonicAngular(),
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideRouter(routes, withHashLocation()),
  ],
})
  .then(() => loadServiceWorker())
  .catch((err) => console.error(err));
