import { Routes } from '@angular/router';
import { RickList } from './Recipes/rickandmorty-list/rickandmorty-list';
import { RickRecipes } from './Recipes/rick-recipes/rickandmorty-recipes';
import { SimpsonRecipes } from './Recipes/thesimpson-recipes/simpson-recipes';
import { SimpsonList } from './Recipes/thesimpson-list/thesimpson-list';
import { DragonRecipes } from './Recipes/dragon_ball-recipes/dragon_ball-recipes';
import { DragonList } from './Recipes/dragon_ball-list/dragon_ball-list';


export const routes: Routes = [
 { path: '', redirectTo: 'rick-list', pathMatch: 'full' },

  { path: 'rick-list', component: RickList },
  { path: 'rick-recipes/:id', component: RickRecipes },

  { path: 'simpson-list', component: SimpsonList },
  { path: 'simpson-recipes/:id', component: SimpsonRecipes },

  { path: 'dragon_ball-list', component: DragonList},
  { path: 'dragon-recipes/:id', component: DragonRecipes },

  { path: '**', redirectTo: 'rick-list' }

];