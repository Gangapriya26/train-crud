import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { TrainList } from './components/train-list/train-list';
import { TrainForm } from './components/train-form/train-form';

export const routes: Routes = [
    {path:'',component:TrainList},
    {path:'add',component:TrainForm},
];
@NgModule(
 {
    imports:[RouterModule.forRoot(routes)],
    exports:[RouterModule]
 }   
)
export class AppRoutingModule{}
