import { Component } from '@angular/core';
import { EnvelopeComponent } from './components/envelope/envelope.component';
import { HomeComponent } from './components/home/home.component';
import { OurStoryComponent } from './components/our-story/our-story.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [
    EnvelopeComponent,
    HomeComponent,
    OurStoryComponent
  ],
})
export class AppComponent {
  showHome = false;
}
