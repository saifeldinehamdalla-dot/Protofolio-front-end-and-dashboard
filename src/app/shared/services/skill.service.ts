import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, catchError, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Skill {
  _id?: string;
  name: string;
  level: number;
  createdAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SkillService {
  private skillsSubject = new BehaviorSubject<Skill[]>([]);
  public data$ = this.skillsSubject.asObservable();

  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  private errorSubject = new BehaviorSubject<string | null>(null);
  public error$ = this.errorSubject.asObservable();

  private editModeSubject = new BehaviorSubject<Skill | null>(null);
  public editMode$ = this.editModeSubject.asObservable();

  constructor(private http: HttpClient) { }

  fetchAll(): void {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);
    this.http.get<Skill[]>(`${environment.apiUrl}/skills`).pipe(
      tap((data) => this.skillsSubject.next(data)),
      catchError((err) => {
        console.error('Error fetching skills', err);
        this.errorSubject.next('Failed to load skills');
        return of([] as Skill[]);
      })
    ).subscribe({ next: () => this.loadingSubject.next(false), error: () => this.loadingSubject.next(false) });
  }

  getAllSkills(): Observable<Skill[]> {
    return this.http.get<Skill[]>(`${environment.apiUrl}/skills`);
  }

  getSkill(id: string): Observable<Skill> {
    return this.http.get<Skill>(`${environment.apiUrl}/skills/${id}`);
  }

  createSkill(skill: Skill): Observable<Skill> {
    return this.http.post<Skill>(`${environment.apiUrl}/skills`, skill).pipe(
      tap((created) => {
        const current = this.skillsSubject.getValue() || [];
        this.skillsSubject.next([...current, created]);
      })
    );
  }

  updateSkill(id: string, skill: Skill): Observable<Skill> {
    return this.http.put<Skill>(`${environment.apiUrl}/skills/${id}`, skill).pipe(
      tap((updated) => {
        const current = this.skillsSubject.getValue() || [];
        this.skillsSubject.next(current.map((s) => s._id === id ? updated : s));
      })
    );
  }

  deleteSkill(id: string): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/skills/${id}`).pipe(
      tap(() => {
        const current = this.skillsSubject.getValue() || [];
        this.skillsSubject.next(current.filter((s) => s._id !== id));
      })
    );
  }

  setEditMode(skill: Skill | null): void {
    this.editModeSubject.next(skill);
  }

  getEditMode(): Skill | null {
    return this.editModeSubject.getValue();
  }
}
