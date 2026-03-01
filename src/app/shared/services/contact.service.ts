import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, catchError, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Contact {
  _id?: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  createdAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private contactsSubject = new BehaviorSubject<Contact[]>([]);
  public data$ = this.contactsSubject.asObservable();

  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  private errorSubject = new BehaviorSubject<string | null>(null);
  public error$ = this.errorSubject.asObservable();

  constructor(private http: HttpClient) { }

  fetchAll(): void {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);
    this.http.get<Contact[]>(`${environment.apiUrl}/contact`).pipe(
      tap((data) => this.contactsSubject.next(data)),
      catchError((err) => {
        console.error('Error fetching contacts', err);
        this.errorSubject.next('Failed to load contacts');
        return of([] as Contact[]);
      })
    ).subscribe({ next: () => this.loadingSubject.next(false), error: () => this.loadingSubject.next(false) });
  }

  getAllContacts(): Observable<Contact[]> {
    return this.http.get<Contact[]>(`${environment.apiUrl}/contact`);
  }

  sendContact(contact: Contact): Observable<Contact> {
    return this.http.post<Contact>(`${environment.apiUrl}/contact`, contact).pipe(
      tap((created) => {
        const current = this.contactsSubject.getValue() || [];
        this.contactsSubject.next([...current, created]);
      })
    );
  }

  deleteContact(id: string): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/contact/${id}`).pipe(
      tap(() => {
        const current = this.contactsSubject.getValue() || [];
        this.contactsSubject.next(current.filter((c) => c._id !== id));
      })
    );
  }
}
