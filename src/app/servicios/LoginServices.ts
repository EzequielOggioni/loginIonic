import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginServices {


  constructor(public http: HttpClient) {

  }


  public enviarLogin(nombre: string, password: string) {
    return this.http.post('localhost:3200', { nombre: nombre, pass: password });
  }
}
