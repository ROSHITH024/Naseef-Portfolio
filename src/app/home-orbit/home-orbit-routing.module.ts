import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeOrbitComponent } from './home-orbit.component';


const routes: Routes = [{ path: '', component: HomeOrbitComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeOrbitRoutingModule { }
