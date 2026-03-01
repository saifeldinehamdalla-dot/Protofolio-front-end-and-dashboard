import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, catchError, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Project {
  _id?: string;
  title: string;
  description: string;
  image?: string;
  githubLink?: string;
  liveLink?: string;
  createdAt?: string;
  updatedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private projectsSubject = new BehaviorSubject<Project[]>([]);
  public data$ = this.projectsSubject.asObservable();

  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  private errorSubject = new BehaviorSubject<string | null>(null);
  public error$ = this.errorSubject.asObservable();

  private editModeSubject = new BehaviorSubject<Project | null>(null);
  public editMode$ = this.editModeSubject.asObservable();

  constructor(private http: HttpClient) { }

  fetchAll(): void {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);
    this.http.get<Project[]>(`${environment.apiUrl}/projects`).pipe(
      tap((data) => this.projectsSubject.next(data)),
      catchError((err) => {
        console.error('Error fetching projects', err);
        this.errorSubject.next('Failed to load projects');
        return of([] as Project[]);
      })
    ).subscribe({ next: () => this.loadingSubject.next(false), error: () => this.loadingSubject.next(false) });
  }

  getAllProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${environment.apiUrl}/projects`);
  }

  getProject(id: string): Observable<Project> {
    return this.http.get<Project>(`${environment.apiUrl}/projects/${id}`);
  }

  createProject(project: Project): Observable<Project> {
    return this.http.post<Project>(`${environment.apiUrl}/projects`, project).pipe(
      tap((created) => {
        const current = this.projectsSubject.getValue() || [];
        this.projectsSubject.next([...current, created]);
      })
    );
  }

  updateProject(id: string, project: Project): Observable<Project> {
    return this.http.put<Project>(`${environment.apiUrl}/projects/${id}`, project).pipe(
      tap((updated) => {
        const current = this.projectsSubject.getValue() || [];
        this.projectsSubject.next(current.map((p) => p._id === id ? updated : p));
      })
    );
  }

  deleteProject(id: string): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/projects/${id}`).pipe(
      tap(() => {
        const current = this.projectsSubject.getValue() || [];
        this.projectsSubject.next(current.filter((p) => p._id !== id));
      })
    );
  }

  setEditMode(project: Project | null): void {
    this.editModeSubject.next(project);
  }

  getEditMode(): Project | null {
    return this.editModeSubject.getValue();
  }
}
