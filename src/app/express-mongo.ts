import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ExpressMongo {


  constructor(private http: HttpClient) { }

  //Create Database and Collection 
  createDatabase(data: any): Observable<any> {
    return this.http.post('http://127.0.0.1:8887/createDB/', //will go to app.post
      { data });
  }

  //Batch Load files 
  batchLoad(data: any): Observable<any> {
    return this.http.post('http://127.0.0.1:8887/batchLoad/', //will go to app.post
      { data });
  }

  // Delete all items 
  deleteAll(): Observable<any> {
    return this.http.delete('http://127.0.0.1:8887/deleteAll/'); //will go to app.delete
  }

  // For Listing page 
  retrieve(): Observable<any> {
    return this.http.get('http://127.0.0.1:8887/retrieve/');
  }



  // Get All items 
  getAllItems(): Observable<any> {
    return this.http.get('http://127.0.0.1:8887/getAllItems/'); //will go to app.get
  }

  //-- Update page 

  // Add New Item 
  insert(data: any): Observable<any> {
    return this.http.post('http://127.0.0.1:8887/insert/', //will go to app.post
      { data });
  }

  // Update Item 
  update(data: any): Observable<any> {
    return this.http.put('http://127.0.0.1:8887/update/', //will go to app.put
      { data });
  }

  // Delete Item by ID 
  deleteItem(params: any): Observable<any> {
    return this.http.delete('http://127.0.0.1:8887/deleteItem/', //will go to app.delete
      { params });
  }

  //--

}
