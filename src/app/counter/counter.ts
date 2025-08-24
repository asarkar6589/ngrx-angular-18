import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectCount } from '../state/counter/counter.selector';
import { AppState } from '../state/app.state';
import { AsyncPipe } from '@angular/common';
import { DecrementCount, IncrementCount, ResetCount } from '../state/counter/counter.action';

@Component({
  selector: 'app-counter',
  imports: [AsyncPipe],
  templateUrl: './counter.html',
  styleUrl: './counter.css'
})
export class Counter {
  count$: Observable<number>;

  constructor(private store: Store<AppState>) {
    this.count$ = this.store.select(selectCount)
  }

  incrementCounter() {
    this.store.dispatch(IncrementCount());
  }

  decrementCounter() {
    this.store.dispatch(DecrementCount());
  }

  resetCounter() {
    this.store.dispatch(ResetCount());
  }
}
