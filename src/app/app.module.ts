import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeOrbitComponent } from './home-orbit/home-orbit.component';

// @NgModule({
//   declarations: [
//     AppComponent,
    
//   ],
//   imports: [
//     BrowserModule,
//     AppRoutingModule,
//     HomeModule,
    
//   ],
//   providers: [],
//   bootstrap: [AppComponent]
// })
// export class AppModule { }

@NgModule({
  declarations: [AppComponent],   
  imports: [
    BrowserModule,
    AppRoutingModule,
    HomeOrbitComponent             // ✅ standalone goes here
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
