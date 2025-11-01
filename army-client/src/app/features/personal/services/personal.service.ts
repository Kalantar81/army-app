import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { Person } from '../components/persons-list/persons-list.component';

@Injectable({
  providedIn: 'root'
})
export class PersonalService {
  
  private mockPersons: Person[] = [
    {
      id: 1,
      firstName: 'John',
      lastName: 'Smith',
      rank: 'Sergeant',
      unit: '1st Infantry Division',
      email: 'john.smith@army.mil',
      phoneNumber: '+1-555-0101',
      dateOfBirth: new Date('1990-05-15'),
      enlistmentDate: new Date('2015-08-20')
    },
    {
      id: 2,
      firstName: 'Sarah',
      lastName: 'Johnson',
      rank: 'Lieutenant',
      unit: '2nd Armored Brigade',
      email: 'sarah.johnson@army.mil',
      phoneNumber: '+1-555-0102',
      dateOfBirth: new Date('1988-12-03'),
      enlistmentDate: new Date('2012-06-15')
    },
    {
      id: 3,
      firstName: 'Michael',
      lastName: 'Brown',
      rank: 'Captain',
      unit: '3rd Special Forces',
      email: 'michael.brown@army.mil',
      phoneNumber: '+1-555-0103',
      dateOfBirth: new Date('1985-09-22'),
      enlistmentDate: new Date('2008-03-10')
    },
    {
      id: 4,
      firstName: 'Emily',
      lastName: 'Davis',
      rank: 'Private First Class',
      unit: '4th Medical Battalion',
      email: 'emily.davis@army.mil',
      phoneNumber: '+1-555-0104',
      dateOfBirth: new Date('1995-07-18'),
      enlistmentDate: new Date('2018-11-05')
    }
  ];

  private nextId = 5;

  constructor() {}

  getAllPersons(): Observable<Person[]> {
    // Simulate API call with delay
    return of([...this.mockPersons]).pipe(delay(1000));
  }

  getPersonById(id: number): Observable<Person | undefined> {
    const person = this.mockPersons.find(p => p.id === id);
    return of(person).pipe(delay(500));
  }

  createPerson(personData: Omit<Person, 'id'>): Observable<Person> {
    const newPerson: Person = {
      ...personData,
      id: this.nextId++
    };
    
    this.mockPersons.push(newPerson);
    return of(newPerson).pipe(delay(1000));
  }

  updatePerson(person: Person): Observable<Person> {
    const index = this.mockPersons.findIndex(p => p.id === person.id);
    if (index !== -1) {
      this.mockPersons[index] = { ...person };
      return of(this.mockPersons[index]).pipe(delay(1000));
    } else {
      throw new Error(`Person with id ${person.id} not found`);
    }
  }

  deletePerson(id: number): Observable<void> {
    const index = this.mockPersons.findIndex(p => p.id === id);
    if (index !== -1) {
      this.mockPersons.splice(index, 1);
      return of(void 0).pipe(delay(500));
    } else {
      throw new Error(`Person with id ${id} not found`);
    }
  }

  deletePersons(ids: number[]): Observable<void> {
    this.mockPersons = this.mockPersons.filter(person => !ids.includes(person.id));
    return of(void 0).pipe(delay(1000));
  }

  searchPersons(searchTerm: string): Observable<Person[]> {
    const filteredPersons = this.mockPersons.filter(person =>
      person.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      person.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      person.rank.toLowerCase().includes(searchTerm.toLowerCase()) ||
      person.unit.toLowerCase().includes(searchTerm.toLowerCase()) ||
      person.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    return of(filteredPersons).pipe(delay(300));
  }

  getPersonsByRank(rank: string): Observable<Person[]> {
    const filteredPersons = this.mockPersons.filter(person => person.rank === rank);
    return of(filteredPersons).pipe(delay(300));
  }

  getPersonsByUnit(unit: string): Observable<Person[]> {
    const filteredPersons = this.mockPersons.filter(person => person.unit === unit);
    return of(filteredPersons).pipe(delay(300));
  }
}
