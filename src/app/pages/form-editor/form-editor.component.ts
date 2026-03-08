import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-editor',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './form-editor.component.html',
  styleUrl: './form-editor.component.css'
})
export class FormEditorComponent {


  meuFormulario = new FormGroup({
    titulo: new FormControl(''),
    descricao: new FormControl('')
  });

  salvarFormulario() {
    console.log('Dados do Form:', this.meuFormulario.value);
  }

}
