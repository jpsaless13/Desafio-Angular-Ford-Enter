import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap, catchError, throwError } from 'rxjs';
import { User } from '../interfaces/IUser.interface';
import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { API_URL } from '../tokens/api-url.tokens';




@Injectable({
  providedIn: 'root'
})
export class AuthService {

  #apiUrl = inject(API_URL);
  private readonly USER_STORAGE_KEY = 'activeUser';

  private _isAuthenticated = new BehaviorSubject<boolean>(!!localStorage.getItem(this.USER_STORAGE_KEY));
  public isAuthenticated$ = this._isAuthenticated.asObservable();

  constructor(private http: HttpClient, private router: Router) { }

  login(credentials: { nome: string; senha: string }): Observable<User> {
    return this.http.post<User>(`${this.#apiUrl}/login`, credentials).pipe(
      tap(userData => {
        localStorage.setItem(this.USER_STORAGE_KEY, JSON.stringify(userData));
        this._isAuthenticated.next(true);
      }),
      catchError((err: HttpErrorResponse) => {
        this._isAuthenticated.next(false);
        return throwError(() => err);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.USER_STORAGE_KEY);
    this._isAuthenticated.next(false);
    this.router.navigate(['/login']);
  }

  public isAuthenticated(): boolean {
    return this._isAuthenticated.value;
  }

  public getActiveUser(): User | null {
    return JSON.parse(localStorage.getItem(this.USER_STORAGE_KEY) || 'null');
  }
}
