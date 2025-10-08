import {Component, inject} from '@angular/core';
import {GifListComponent} from './ui/gif-list.component';
import {RedditService} from '../shared/data-access/reddit.service';
import {InfiniteScrollDirective} from 'ngx-infinite-scroll';
import {SearchBarComponent} from './ui/search-bar.component';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

@Component({
  selector: 'app-home',
  template: `
    <app-search-bar
      [subredditFormControl]="redditService.subredditFormControl"
    ></app-search-bar>

    @if (redditService.loading()){
      <mat-progress-spinner mode="indeterminate" diameter="50" />
    } @else {
      <app-gif-list
        [gifs]="redditService.gifs()"
        infiniteScroll
        (scrolled)="redditService.pagination$.next(redditService.lastKnownGif())"
        class="grid-container"
      />
    }
  `,
  imports: [
    GifListComponent,
    InfiniteScrollDirective,
    SearchBarComponent,
    MatProgressSpinnerModule
  ],
  standalone: true
})
export default class HomeComponent {
  redditService = inject(RedditService);
}
