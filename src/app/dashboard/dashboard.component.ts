import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface User {
  id: string;
  name: string;
  phone: string;
  transactionCategory: string;
  transactionType: string;
  transactionAmount: number;
  accountType: string;
  balanceAmount: number;
}

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  sidebarOpen = false;

  constructor(private router: Router) { }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  onLogout() {
    this.router.navigate(['/login']);
  }

  users: User[] = [
    {
      id: "123456789",
      name: "Monicca James",
      phone: "+91 9876543210",
      transactionCategory: "Income",
      transactionType: "Salary",
      transactionAmount: 200,
      accountType: "Savings",
      balanceAmount: 6000
    },
    {
      id: "123456789",
      name: "Samantha",
      phone: "+91 9876543210",
      transactionCategory: "Income",
      transactionType: "Salary",
      transactionAmount: 200,
      accountType: "Savings",
      balanceAmount: 6000
    },
    {
      id: "123456789",
      name: "Catherine",
      phone: "+91 9876543210",
      transactionCategory: "Income",
      transactionType: "Salary",
      transactionAmount: 200,
      accountType: "Savings",
      balanceAmount: 6000
    },
    {
      id: "123456789",
      name: "Monicca James",
      phone: "+91 9876543210",
      transactionCategory: "Income",
      transactionType: "Salary",
      transactionAmount: 200,
      accountType: "Savings",
      balanceAmount: 6000
    },
    {
      id: "123456789",
      name: "Ileana Sam",
      phone: "+91 9876543210",
      transactionCategory: "Income",
      transactionType: "Salary",
      transactionAmount: 200,
      accountType: "Savings",
      balanceAmount: 6000
    }
  ];
}
