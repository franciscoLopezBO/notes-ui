import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface Note {
  id: string;
  title: string;
  tags: string[];
  content: string;
  lastEdited: string;
}

@Component({
  selector: 'app-panel',
  templateUrl: './panel.component.html',
  styleUrls: ['./panel.component.css']
})
export class PanelComponent {
  @Input() notes: Note[] = [];
  @Input() selectedNoteId: string | null = null;
  @Output() noteSelected = new EventEmitter<string>();
  @Output() createNote = new EventEmitter<void>();

  selectNote(id: string) {
    this.noteSelected.emit(id);
  }

  onCreateNote() {
    this.createNote.emit();
  }
}
