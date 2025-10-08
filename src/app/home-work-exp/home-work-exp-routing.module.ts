import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeWorkExpComponent } from './home-work-exp.component';

const routes: Routes = [{ path: '', component: HomeWorkExpComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeWorkExpRoutingModule { }
