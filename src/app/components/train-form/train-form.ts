import { Component } from '@angular/core';
import { TrainService } from '../../services/train-service';
import { NgModel } from '@angular/forms';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-train-form',
  imports: [FormsModule],
  templateUrl: './train-form.html',
  styleUrl: './train-form.css'
})
export class TrainForm {
  train={trainName:'',starttime:'',source:'',destination:''};

  constructor(private trainservice:TrainService){

  }
  saveTrain():void{
    this.trainservice.create(this.train).subscribe(()=>
    {
      alert('Train added')
      this.train={trainName:'',starttime:'',source:'',destination:''}
    }
    )
  }


}
