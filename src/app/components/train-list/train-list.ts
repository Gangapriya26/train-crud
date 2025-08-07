import { Component, OnInit } from '@angular/core';
import { TrainService } from '../../services/train-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-train-list',
  imports: [CommonModule],
  templateUrl: './train-list.html',
  styleUrl: './train-list.css'
})
export class TrainList implements OnInit {
  train:any[]=[]
  constructor(private trainService:TrainService){
  }
  ngOnInit(): void {
    this.loadtraindata() 
  }
  loadtraindata():void{
    this.trainService.getTrain().subscribe(data=>this.train=data)
  }
  deletetrain(number:number): void{
    this.trainService.delete(number).subscribe(()=>this.loadtraindata())
  }


  


}
