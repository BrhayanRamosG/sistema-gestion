import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Action } from 'src/app/core/models/action.type';
import { Table } from 'src/app/core/models/table.interface';

@Component({
  selector: 'app-table',
  imports: [],
  templateUrl: './table.component.html',
  styleUrl: './table.component.css',
})
export class TableComponent<T = any> {
  @Input() columns: Table<T>[] = [];
  @Input() data: T[] = [];
  @Output() action = new EventEmitter<{ name: Action; row: T }>();
  @Input() dataTip = '';

  emitAction(name: Action, row: T) {
    this.action.emit({ name, row });
  }

  getValue(row: T, key: string | keyof T): any {
    return row[key as keyof T];
  }
}
