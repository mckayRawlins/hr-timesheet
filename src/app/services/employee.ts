import { Injectable } from '@angular/core';
import { Firestore, collectionData, docData } from '@angular/fire/firestore';
import {
  collection,
  addDoc,
  query,
  where,
  doc,
  DocumentReference,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
import { Employee } from '../interfaces/employee';
import { Observable } from 'rxjs';
import { CollectionReference } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private employeeHoursCollection: CollectionReference;

  constructor(private firestore: Firestore) {
    this.employeeHoursCollection = collection(this.firestore, 'employee-hours');
  }

  saveEmployeeHours(employee: Employee): Promise<DocumentReference> {
    return addDoc(this.employeeHoursCollection, employee);
  }

  getEmployeeHoursByDepartment(departmentId: string): Observable<Employee[]> {
    const departmentQuery = query(
      this.employeeHoursCollection,
      where('departmentId', '==', departmentId)
    );

    return collectionData(departmentQuery, { idField: 'id' }) as Observable<Employee[]>;
  }

  updateEmployeeHours(employee: Employee): Promise<void> {
    const employeeDoc = doc(this.firestore, `employee-hours/${employee.id}`);
    return updateDoc(employeeDoc, { ...employee });
  }

  deleteEmployeeHours(employee: Employee): Promise<void> {
    const employeeDoc = doc(this.firestore, `employee-hours/${employee.id}`);
    return deleteDoc(employeeDoc);
  }
}
