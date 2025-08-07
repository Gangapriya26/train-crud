import { Injectable } from '@angular/core';

import { Observable } from 'rxjs';
import { HttpClient, provideHttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class TrainService {
  private url="http://localhost:8080/all"
  constructor (private http:HttpClient)
  {

  }
   
  getTrain():Observable<any>{
    return this.http.get(this.url);
  }
  getById(number:number):Observable<any>{
    return this.http.get(`${this.url}/find/${number}`);
  }
  create(train:any ):Observable<any>{
    return this.http.post(`${this.url}/add`,train);
  }

  update(number:number,train:any):Observable<any>{
    return this.http.put(`${this.url}/update/${number}`,train);
  }

  delete(number:number):Observable<any>{
    return this.http.delete(`${this.url}/delete/${number}`);
  }


}
