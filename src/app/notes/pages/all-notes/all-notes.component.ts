import { Component, OnInit } from '@angular/core';
import { Note } from '../../components/panel/panel.component';
import { NotesService } from '../../services/notes.service';

@Component({
  selector: 'app-all-notes',
  templateUrl: './all-notes.component.html',
  styleUrls: ['./all-notes.component.css']
})
export class AllNotesComponent implements OnInit {
  notes: Note[] = [
    { id: '1', title: 'Japan Travel Planning', tags: ['Travel', 'Personal'], content:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit dolor possimus tenetur iusto nesciunt labore corrupti eos repellat laudantium! Aut, hic excepturi? Officiis illum quisquam non optio qui, quis repellat.', lastEdited: '28 Oct 2024' },
    { id: '2', title: 'Favorite Pasta Recipes', tags: ['Cooking', 'Recipes'], content:'Odit dolor possimus tenetur iusto nesciunt labore corrupti eos repellat laudantium! Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit dolor possimus tenetur iusto nesciunt labore corrupti eos repellat laudantium! Aut, hic excepturi? Officiis illum quisquam non optio qui, quis repellat.', lastEdited: '27 Oct 2024' },
    { id: '3', title: 'Weekly Workout Plan', tags: ['Dev', 'React'], content:'Aut, hic excepturi? Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit dolor possimus tenetur iusto nesciunt labore corrupti eos repellat laudantium! Aut, hic excepturi? Officiis illum quisquam non optio qui, quis repellat.', lastEdited: '25 Oct 2024' },
    { id: '4', title: 'Meal Prep Ideas', tags: ['Cooking', 'Health', 'Recipes'], content:'Officiis illum quisquam non optio qui, quis repellat. Odit dolor possimus tenetur iusto nesciunt labore corrupti eos repellat laudantium! Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit dolor possimus tenetur iusto nesciunt labore corrupti eos repellat laudantium! Aut, hic excepturi?', lastEdited: '12 Oct 2024' },
    { id: '5', title: 'Reading List', tags: ['Personal', 'Dev'], content:'Labore corrupti eos repellat laudantium! Officiis illum quisquam non optio qui, quis repellat.', lastEdited: '05 Oct 2024' }
  ];

  emptySelectNote = {
    title : '',
    content : '',
    lastEdited : '',
    tags : [],
  }

  filteredNotes: Note[] = [...this.notes];
  selectedNoteId: string | null = null;

  selectedNote: { title: string; tags: string[]; content: string; lastEdited: string } = {...this.emptySelectNote};

  constructor(private notesService: NotesService) {}

  ngOnInit() {
    //this.loadNotes();
  }

  loadNotes() {
    let userData = localStorage.getItem('user');
    if(userData) {
      let user = JSON.parse(userData);
      this.notesService.getUserNotes(user.id).subscribe({
        next: (response) => (this.notes = response),
        error: (err) => console.error('Error loading tags', err)
      });
    }
  }

  onSearch(query: string) {
    this.filteredNotes = this.notes.filter(note =>
      note.title.toLowerCase().includes(query.toLowerCase()) ||
      note.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );
  }

  onSelectNote(id: string) {
    this.selectedNoteId = id;
    const note = this.notes.find(n => n.id === id);
    if (note) {
      this.selectedNote = {
        title: note.title,
        tags: [...note.tags],
        content: note.content,
        lastEdited: note.lastEdited
      };
    }
  }

  onCreateNote() {
    this.selectedNoteId = null;
    this.selectedNote = {...this.emptySelectNote};
  }

  onSaveNote() {
    if (this.selectedNoteId) {
      const index = this.notes.findIndex(n => n.id === this.selectedNoteId);
      if (index !== -1 && this.selectedNote) {
        this.notes[index] = {
          ...this.notes[index],
          title: this.selectedNote.title,
          tags: [...this.selectedNote.tags],
          lastEdited: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
        };
      }
    } else if (this.selectedNote) {
      const newNote: Note = {
        id: (this.notes.length + 1).toString(),
        title: this.selectedNote.title,
        content: this.selectedNote.content,
        tags: [...this.selectedNote.tags],
        lastEdited: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
      };
      this.notes.unshift(newNote);
    }
    this.filteredNotes = [...this.notes];
    this.selectedNoteId = null;
    this.selectedNote = {...this.emptySelectNote};
  }

  onCancelEdit() {
    this.selectedNoteId = null;
    this.selectedNote = {...this.emptySelectNote};
  }

  onArchiveNote() {
    if (!this.selectedNoteId) return;
    this.notes = this.notes.filter(n => n.id !== this.selectedNoteId);
    this.filteredNotes = [...this.notes];
    this.selectedNoteId = null;
    this.selectedNote = {...this.emptySelectNote};
  }

  onDeleteNote() {
    if (!this.selectedNoteId) return;
    this.notes = this.notes.filter(n => n.id !== this.selectedNoteId);
    this.filteredNotes = [...this.notes];
    this.selectedNoteId = null;
    this.selectedNote = {...this.emptySelectNote};
  }
}
