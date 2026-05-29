import { Component, OnInit } from '@angular/core';
import { SalesPerson } from './sales-person';

@Component({
  selector: 'app-sales-person-list',
  templateUrl: './sales-person-list-bootstrap.component.html',
  styleUrls: ['./sales-person-list.component.css'],
})
export class SalesPersonListComponent implements OnInit {
  constructor() {}

  salesPersonList: SalesPerson[] = [
    new SalesPerson('Edward', 'Newgate', 'edward.newgate@seha.com', 50000),
    new SalesPerson('Marshall', 'Teach', 'marshall.teach@seha.com', 40000),
    new SalesPerson('William', 'Kidd', 'william.kidd@seha.com', 90000),
    new SalesPerson('John', 'Marston', 'john.marston@seha.com', 60000),
  ];

  ngOnInit(): void {}
}
