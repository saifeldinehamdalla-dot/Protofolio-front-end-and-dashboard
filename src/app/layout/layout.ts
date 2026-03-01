import { Component } from '@angular/core';
import { Footer } from '../shared/footer/footer';
import { Sidebar } from '../shared/sidebar/sidebar';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet,Sidebar,Footer],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {

}
