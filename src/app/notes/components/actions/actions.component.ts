import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-actions',
  templateUrl: './actions.component.html',
  styleUrls: ['./actions.component.css']
})
export class ActionsComponent {
  archiveIconUrl : string = 'assets/Archive.png';
  deleteIconUrl : string = 'assets/Delete.png';
  restoreIconUrl : string = 'assets/Refresh.png';

  @Input() isArchived = false;
  @Output() archive = new EventEmitter<void>();
  @Output() restore = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();
}
