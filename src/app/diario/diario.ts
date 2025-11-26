import { Component } from '@angular/core';
import { DiarioTurma } from '../../model/diarioturma';
import { RegistroNota } from '../../model/registronota';
import { Estudante } from '../../model/estudante';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-diario',
  imports: [FormsModule],
  templateUrl: './diario.html',
  styleUrl: './diario.scss',
})
export class Diario {
  poo: DiarioTurma

  constructor() {
    this.poo = new DiarioTurma('TSI2.2025.POO', 
                         'Programação Orientada a Objetos',
                         'Bruno Gomes')

    const yuri = new RegistroNota(new Estudante('Yuri', '2025039292'))
    const iago = new RegistroNota(new Estudante('Iago', '2025039221'))
    const joao = new RegistroNota(new Estudante('João', '2025039232'))
    const sofia = new RegistroNota(new Estudante('Sofia', '2025039201'))
    const poliana = new RegistroNota(new Estudante('Poliana', '2025039299'))

    this.poo.adicionarRegistroNota(yuri)
    this.poo.adicionarRegistroNota(iago)
    this.poo.adicionarRegistroNota(joao)
    this.poo.adicionarRegistroNota(sofia)
    this.poo.adicionarRegistroNota(poliana)
    console.log(poliana)

  }

 
}
