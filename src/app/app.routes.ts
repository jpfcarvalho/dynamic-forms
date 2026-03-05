import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { FormEditorComponent } from './pages/form-editor/form-editor.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'editor', component: FormEditorComponent },
    { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' }
];
