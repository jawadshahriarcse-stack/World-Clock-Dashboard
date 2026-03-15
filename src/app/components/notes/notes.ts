import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './notes.html',
  styleUrl: './notes.css'
})
export class Notes implements OnInit {
  notes: Note[] = [];
  selectedNote: Note | null = null;
  newNoteTitle = '';
  editContent = '';
  showForm = false;

  ngOnInit() {
    this.loadNotes();
  }

  createNote() {
    if (this.newNoteTitle.trim()) {
      const note: Note = {
        id: Date.now().toString(),
        title: this.newNoteTitle,
        content: '',
        createdAt: new Date(),
        updatedAt: new Date()
      };
      this.notes.push(note);
      this.selectedNote = note;
      this.editContent = '';
      this.newNoteTitle = '';
      this.showForm = false;
      this.saveNotes();
    }
  }

  selectNote(note: Note) {
    if (this.selectedNote) {
      this.updateNote();
    }
    this.selectedNote = note;
    this.editContent = note.content;
  }

  updateNote() {
    if (this.selectedNote) {
      this.selectedNote.content = this.editContent;
      this.selectedNote.updatedAt = new Date();
      this.saveNotes();
    }
  }

  deleteNote(id: string) {
    this.notes = this.notes.filter(n => n.id !== id);
    if (this.selectedNote?.id === id) {
      this.selectedNote = null;
      this.editContent = '';
    }
    this.saveNotes();
  }

  closeNote() {
    this.updateNote();
    this.selectedNote = null;
    this.editContent = '';
  }

  private saveNotes() {
    localStorage.setItem('notes', JSON.stringify(this.notes));
  }

  private loadNotes() {
    const saved = localStorage.getItem('notes');
    this.notes = saved ? JSON.parse(saved) : [];
  }
}
