import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GokuService {
  gokuUrl = 'https://dragonball-api.com/api/characters';
  constructor(private http: HttpClient) { }

  getGoku() {
    return this.http.get(this.gokuUrl)
  }

}
