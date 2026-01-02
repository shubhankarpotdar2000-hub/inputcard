import { Component, OnInit } from '@angular/core';
import { Imovie } from '../models/movie';
import { movieArray } from '../consts/movie';

@Component({
  selector: 'app-movie-dashbord',
  templateUrl: './movie-dashbord.component.html',
  styleUrls: ['./movie-dashbord.component.scss']
})
export class MovieDashbordComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

   movieData : Array<Imovie> = movieArray

}
