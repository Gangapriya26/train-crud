import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TrainForm } from './components/train-form/train-form';
import { TrainList } from './components/train-list/train-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,TrainForm,TrainList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'train-crud';
}
