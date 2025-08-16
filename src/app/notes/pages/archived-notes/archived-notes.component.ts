import { Component } from '@angular/core';
import { Note } from '../../components/panel/panel.component';

@Component({
  selector: 'app-archived-notes',
  templateUrl: './archived-notes.component.html',
  styleUrls: ['./archived-notes.component.css']
})
export class ArchivedNotesComponent {
  archivedNotes: Note[] = [
    { id: '1', title: 'TypeScript Migration Guide', tags: ['Dev', 'React', 'TypeScript'], content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit dolor possimus tenetur iusto nesciunt labore corrupti eos repellat laudantium! Aut, hic excepturi? Officiis illum quisquam non optio qui, quis repellat.', lastEdited: '26 Oct 2024' },
    { id: '2', title: 'Gift Ideas', tags: ['Personal', 'Shopping'], content: 'Odit dolor possimus tenetur iusto nesciunt labore corrupti eos repellat laudantium! Aut, hic excepturi? Officiis illum quisquam non optio qui, quis repellat.', lastEdited: '20 Oct 2024' },
    { id: '3', title: 'React Component Library', tags: ['Dev', 'React'], content: 'Aut, hic excepturi? Officiis illum quisquam non optio qui, quis repellat.', lastEdited: '15 Oct 2024' }
  ];

  filteredNotes: Note[] = [...this.archivedNotes];
  selectedNoteId: string | null = null;

  selectedNote: { title: string; tags: string[]; content: string; lastEdited: string } | null = null;

  onSearch(query: string) {
    this.filteredNotes = this.archivedNotes.filter(note =>
      note.title.toLowerCase().includes(query.toLowerCase()) ||
      note.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );
  }

  onSelectNote(id: string) {
    this.selectedNoteId = id;
    const note = this.archivedNotes.find(n => n.id === id);
    if (note) {
      this.selectedNote = {
        title: note.title,
        tags: [...note.tags],
        content: note.content,
        lastEdited: note.lastEdited
      };
    }
  }

  onSaveNote() {
    if (this.selectedNoteId) {
      const index = this.archivedNotes.findIndex(n => n.id === this.selectedNoteId);
      if (index !== -1 && this.selectedNote) {
        this.archivedNotes[index] = {
          ...this.archivedNotes[index],
          title: this.selectedNote.title,
          tags: [...this.selectedNote.tags],
          lastEdited: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
        };
      }
    }
    this.filteredNotes = [...this.archivedNotes];
    this.selectedNoteId = null;
    this.selectedNote = null;
  }

  onCancelEdit() {
    this.selectedNoteId = null;
    this.selectedNote = null;
  }

  onRestoreNote() {
    if (!this.selectedNoteId) return;
    this.archivedNotes = this.archivedNotes.filter(n => n.id !== this.selectedNoteId);
    this.filteredNotes = [...this.archivedNotes];
    this.selectedNoteId = null;
    this.selectedNote = null;
  }

  onDeleteNote() {
    if (!this.selectedNoteId) return;
    this.archivedNotes = this.archivedNotes.filter(n => n.id !== this.selectedNoteId);
    this.filteredNotes = [...this.archivedNotes];
    this.selectedNoteId = null;
    this.selectedNote = null;
  }
}
