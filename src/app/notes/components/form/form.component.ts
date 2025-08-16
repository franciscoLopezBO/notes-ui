import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent {
  clockIconUrl : string = 'assets/CircleClock.svg';
  tagIconUrl : string = 'assets/Tag.png';

  @Input() title: string = 'Enter a title...';
  @Output() titleChange = new EventEmitter<string>();

  @Input() tags: string[] = [];
  @Output() tagsChange = new EventEmitter<string[]>();

  @Input() content: string = '';
  @Output() contentChange = new EventEmitter<string>();

  @Input() lastEdited: string = '';
  @Output() lastEditedChange = new EventEmitter<string>();

  onTitleInput(value: string) {
    this.titleChange.emit(value);
  }

  onTagsInput(value: string) {
    this.tagsChange.emit(value.split(',').map(tag => tag.trim()));
  }

  onContentInput(value: string) {
    this.contentChange.emit(value);
  }

  onLastEditedInput(value: string) {
    this.lastEditedChange.emit(value);
  }

  @Output() save = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  onSave() {
    this.save.emit();
  }

  onCancel() {
    this.cancel.emit();
  }
}
