import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Bookmark {
  id: string;
  title: string;
  url: string;
  icon: string;
}

@Component({
  selector: 'app-bookmarks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bookmarks.html',
  styleUrl: './bookmarks.css'
})
export class Bookmarks implements OnInit {
  bookmarks: Bookmark[] = [];
  newTitle = '';
  newUrl = '';
  showForm = false;

  ngOnInit() {
    this.loadBookmarks();
  }

  addBookmark() {
    if (this.newTitle.trim() && this.newUrl.trim()) {
      const bookmark: Bookmark = {
        id: Date.now().toString(),
        title: this.newTitle,
        url: this.newUrl.startsWith('http') ? this.newUrl : `https://${this.newUrl}`,
        icon: this.getFaviconUrl(this.newUrl)
      };
      this.bookmarks.push(bookmark);
      this.saveBookmarks();
      this.newTitle = '';
      this.newUrl = '';
      this.showForm = false;
    }
  }

  deleteBookmark(id: string) {
    this.bookmarks = this.bookmarks.filter(b => b.id !== id);
    this.saveBookmarks();
  }

  openBookmark(url: string) {
    window.open(url, '_blank');
  }

  private getFaviconUrl(url: string): string {
    try {
      const domain = new URL(url.startsWith('http') ? url : `https://${url}`).hostname;
      return `https://www.google.com/s2/favicons?sz=32&domain=${domain}`;
    } catch {
      return '🔗';
    }
  }

  private saveBookmarks() {
    localStorage.setItem('bookmarks', JSON.stringify(this.bookmarks));
  }

  private loadBookmarks() {
    const saved = localStorage.getItem('bookmarks');
    this.bookmarks = saved ? JSON.parse(saved) : [];
  }
}
