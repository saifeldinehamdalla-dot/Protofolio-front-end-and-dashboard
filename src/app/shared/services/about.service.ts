import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface About {
  _id?: string;
  title: string;
  content: string;
  updatedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AboutService {
  private aboutSubject = new BehaviorSubject<About[]>([]);
  public data$ = this.aboutSubject.asObservable();

  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  private errorSubject = new BehaviorSubject<string | null>(null);
  public error$ = this.errorSubject.asObservable();

  private editModeSubject = new BehaviorSubject<About | null>(null);
  public editMode$ = this.editModeSubject.asObservable();

  constructor(private http: HttpClient) {}

  fetchAll(): void {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);
    this.http.get<About[]>(`${environment.apiUrl}/about`).pipe(
      tap((data) => this.aboutSubject.next(data)),
      catchError((err) => {
        console.error('Error fetching abouts', err);
        this.errorSubject.next('Failed to load about information');
        return of([] as About[]);
      })
    ).subscribe({
      next: () => this.loadingSubject.next(false),
      error: () => this.loadingSubject.next(false)
    });
  }

  getAllAbout(): Observable<About[]> {
    return this.http.get<About[]>(`${environment.apiUrl}/about`);
  }

  getAbout(id: string): Observable<About> {
    return this.http.get<About>(`${environment.apiUrl}/about/${id}`);
  }

  createAbout(about: About): Observable<About> {
    return this.http.post<About>(`${environment.apiUrl}/about`, about).pipe(
      tap((created) => {
        const current = this.aboutSubject.getValue() || [];
        this.aboutSubject.next([...current, created]);
      })
    );
  }

  updateAbout(id: string, about: About): Observable<About> {
    return this.http.put<About>(`${environment.apiUrl}/about/${id}`, about).pipe(
      tap((updated) => {
        const current = this.aboutSubject.getValue() || [];
        const next = current.map((a) => (a._id === id ? updated : a));
        this.aboutSubject.next(next);
      })
    );
  }

  deleteAbout(id: string): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/about/${id}`).pipe(
      tap(() => {
        const current = this.aboutSubject.getValue() || [];
        this.aboutSubject.next(current.filter((a) => a._id !== id));
      })
    );
  }

  setEditMode(about: About | null): void {
    this.editModeSubject.next(about);
  }

  getEditMode(): About | null {
    return this.editModeSubject.getValue();
  }
}
