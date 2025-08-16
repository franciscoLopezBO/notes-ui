import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { NotesRoutingModule } from './notes-routing.module';
import { PanelComponent } from './components/panel/panel.component';
import { ActionsComponent } from './components/actions/actions.component';
import { FormComponent } from './components/form/form.component';
import { AllNotesComponent } from './pages/all-notes/all-notes.component';
import { ArchivedNotesComponent } from './pages/archived-notes/archived-notes.component';
import { HeaderComponent } from './components/header/header.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';

@NgModule({
  declarations: [
    PanelComponent,
    ActionsComponent,
    FormComponent,
    AllNotesComponent,
    ArchivedNotesComponent,
    HeaderComponent,
    SidebarComponent
  ],
  imports: [
    CommonModule,
    NotesRoutingModule,
    FormsModule
  ]
})
export class NotesModule { }
