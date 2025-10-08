import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home.component';
import { HomeRoutingModule } from './home-routing.module';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { HomeOrbitComponent } from '../home-orbit/home-orbit.component';
import { HomeOrbitRoutingModule } from '../home-orbit/home-orbit-routing.module';
import { HomeWorkExpComponent } from '../home-work-exp/home-work-exp.component';
import { HomeWorksComponent } from '../home-works/home-works.component';
import { HomeContactComponent } from '../home-contact/home-contact.component';



// @NgModule({
//   declarations: [
//     HomeComponent,
//     HomeOrbitComponent
//   ],
//   schemas: [CUSTOM_ELEMENTS_SCHEMA],
//   imports: [
//     CommonModule,
//     HomeRoutingModule,
//     HomeWorkExpModule,  // ✅ now works because component is exported
//     HomeOrbitComponent
//   ]
// })
// export class HomeModule { }
@NgModule({
  declarations: [HomeComponent],
  imports: [
    CommonModule,
    HomeRoutingModule,
    HomeOrbitComponent,     // ✅ standalone import
    HomeWorkExpComponent,    // ✅ standalone import
    HomeWorksComponent,
  ]
})
export class HomeModule { }
