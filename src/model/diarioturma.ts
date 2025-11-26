import { RegistroNota } from "./registronota"

export class DiarioTurma {
    //Definir atributos
    private __codTurma: string = ''
    private __nomeDisciplina: string = ''
    private __docente: string = ''

    private notas: RegistroNota[]

    constructor(cod: string, nomeDisc: string, docente: string) {
        this.codTurma = cod
        this.nomeDisciplina = nomeDisc
        this.docente = docente
        this.notas = []
    }

    //métodos sets e gets
    public get codTurma(): string {
        return this.__codTurma
    }
    public set codTurma(value: string) {
        this.__codTurma = value
    }

    public get nomeDisciplina(): string {
        return this.__nomeDisciplina
    }

    public set nomeDisciplina(value: string) {
        this.__nomeDisciplina = value
    }

    public get docente(): string {
        return this.__docente
    }
    public set docente(value: string) {
        this.__docente = value
    }

    registroExiste(reg: RegistroNota): boolean {
        const existe = this.notas.find(rn => rn.obterEstudante().matricula === reg.obterEstudante().matricula)

        if (existe) {
            return true
        }
        return false
    }

    //método para adicionar novo registro de notas
    adicionarRegistroNota(novo: RegistroNota): boolean {
        if (!this.registroExiste(novo)) {
            this.notas.push(novo)
            return true
        }    
        return false
    }
    
    //método para obter o registro de todas as notas
    obterRegistrosNotas(): RegistroNota[] {
        return [...this.notas]
    }
    //método para obter 1 registro dado a matrícula

}