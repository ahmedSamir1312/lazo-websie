import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-board-report',
  standalone: true,
  imports: [CommonModule ,FormsModule , ReactiveFormsModule],
  templateUrl: './board-report.component.html',
  styleUrl: './board-report.component.scss'
})
export class BoardReportComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      columns: this.fb.array<FormGroup>([
        this.createColumn('Pending'),
        this.createColumn('Approved'),
        this.createColumn('Done')
      ])
    });
  }

  // Getter للـ columns
  get columns(): FormArray<FormGroup> {
    return this.form.get('columns') as FormArray<FormGroup>;
  }

  // إنشاء Column جديد
  createColumn(title: string): FormGroup {
    return this.fb.group({
      title: [title],
      cards: this.fb.array([
        this.createCard(1, 'Order A', '2h', '2025-08-24', 'High'),
        this.createCard(2, 'Order B', '3h', '2025-08-25', 'Medium')
      ])
    });
  }

  // إنشاء Card جديد
  createCard(id: number, orderName: string, operationTime: string, date: string, priority: string): FormGroup {
    return this.fb.group({
      id: [id],
      orderName: [orderName],
      operationTime: [operationTime],
      date: [date],
      priority: [priority]
    });
  }

  // Getter للكروت بتاعة Column معين
  getCards(columnIndex: number): FormArray<FormGroup> {
    return this.columns.at(columnIndex).get('cards') as FormArray<FormGroup>;
  }

  // إضافة Card جديد في Column معين
  addCard(columnIndex: number) {
    const cards = this.getCards(columnIndex);
    cards.push(this.createCard(
      cards.length + 1,
      `Order ${cards.length + 1}`,
      '1h',
      new Date().toISOString().split('T')[0],
      'Low'
    ));
  }
}
