import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-form-editor',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe, MatIconModule],
  templateUrl: './form-editor.component.html',
  styleUrl: './form-editor.component.css'
})
export class FormEditorComponent {


  meuFormulario = new FormGroup({
    titulo: new FormControl('', [
        Validators.required,
        Validators.minLength(5)
      ]),
    descricao: new FormControl(''),
    perguntas: new FormArray([])
  });

  salvarFormulario() {
    if (this.meuFormulario.valid) {
      console.log('Dados Válidos e Prontos para Salvar:', this.meuFormulario.value);
    } else {
      this.meuFormulario.markAllAsTouched();
    }
  }

  get tituloForm() {
    return this.meuFormulario.get('titulo');
  }

  get perguntasFormArray() {
    return this.meuFormulario.get('perguntas') as FormArray;
  }

  adicionarPergunta() {

    const novaPergunta = new FormGroup({
      texto: new FormControl('', Validators.required),
      tipo: new FormControl('texto_curto', Validators.required),
      obrigatoria: new FormControl(false)
    });

    this.perguntasFormArray.push(novaPergunta);
  }

  removerPergunta(index: number) {
    this.perguntasFormArray.removeAt(index);
  }

}
