import { Component, OnInit } from '@angular/core';
import { TagService } from '../../../shared/services/tag.service';
import { Tag } from '../../../shared/models/Tag.model';

interface MenuItem {
  label: string;
  icon: string;
  route?: string;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {

  tagIconUrl : string = 'assets/Tag.png';
  notesIconUrl : string = 'assets/LogoWrapperSmall.png';

  tags: Tag[] = [];
  mainMenu: MenuItem[] = [
    { label: 'All Notes', icon: 'assets/Home.png', route: '/notes/all' },
    { label: 'Archived Notes', icon: 'assets/Archive.png', route: '/notes/archived' }
  ];

  constructor(private tagService: TagService) {}

  ngOnInit(): void {
    this.loadTags();
  }

  loadTags() {
    let userData = localStorage.getItem('user');
    if(userData) {
      let user = JSON.parse(userData);
      this.tagService.getUserTags(user.id).subscribe({
        next: (response) => (this.tags = response),
        error: (err) => console.error('Error loading tags', err)
      });
    }
  }

  getNotesByTag(_t18: Tag) {
    throw new Error('Method not implemented.');
  }
}
