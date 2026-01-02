import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { MovieComponent } from './shares/components/movie/movie.component';
import { MovieDashbordComponent } from './shares/components/movie-dashbord/movie-dashbord.component';

@NgModule({
  declarations: [
    AppComponent,
    MovieComponent,
    MovieDashbordComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
