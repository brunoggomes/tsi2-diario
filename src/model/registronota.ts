import { Estudante } from "./estudante"

export enum Situacao {
    CURSANDO = "Cursando",
    TRANCADO = "Trancado",
    CANCELADO = "Cancelado",
    APROVADO = "Aprovado(a)",
    PROVAFINAL = "Prova final",
    REPROVADO = "Reprovado(a)"
}

export class RegistroNota {
    private estudante: Estudante
    private _etapa1: number | undefined
    private _etapa2: number | undefined
    private mediaParcial: number | undefined
    private mediaFinal: number | undefined
    private situacao: Situacao

    constructor(es: Estudante, 
                e1: number | undefined = undefined, 
                e2: number | undefined = undefined) {
        this.estudante = es
        this.etapa1 = e1
        this.etapa2 = e2
        this.mediaParcial = undefined
        this.mediaFinal = undefined
        this.situacao = Situacao.CURSANDO
    }

    public get etapa1(): number | undefined {
        return this._etapa1
    }

    public set etapa1(nota: number | undefined) {
        if (nota && nota >= 0 && nota <= 100) {
            this._etapa1 = nota
        } else {
            this._etapa1 = undefined
        }
    }

    public get etapa2(): number | undefined {
        return this._etapa2
    }

    public set etapa2(nota: number | undefined) {
        if (nota && nota >= 0 && nota <= 100) {
            this._etapa2 = nota
        } else {
            this._etapa2 = undefined
        }
    }


    /** Modifica a nota da etapa 2 */
    setEtapa2(nota: number): boolean {
        if (nota >= 0 && nota <= 100) {
            this.etapa2 = nota
            return true
        }
        return false
    }

    getEtapa2(): number | undefined {
        return this.etapa2
    }

    obterEstudante() {
        return this.estudante
    }

    calcularMediaParcial(): number | undefined {
        //Calcular a média parcial pela fórmula
        let mp = undefined

        if (this.etapa1 && this.etapa2) {
            mp = (this.etapa1 * 2 + this.etapa2 * 3) / 5
        }

        //atualizar a situação
        if(mp && mp >= 60) {
            this.situacao = Situacao.APROVADO
        } else if (mp && mp >= 10){
            this.situacao = Situacao.PROVAFINAL
        } else if (mp && mp < 10) {
            this.situacao = Situacao.REPROVADO
        }
        
        //salvar a média parcial no atributo
        this.mediaParcial = mp

        //retornar a média parcial
        return mp
    }

    calcularMediaFinal(avFinal: number | undefined = undefined) {
        let mf = undefined
        if (avFinal && this.mediaParcial && this.mediaParcial >= 10) {
            mf = (avFinal + this.mediaParcial) / 2
            //situacao a depender de mf
        } else if (avFinal && this.mediaParcial && this.mediaParcial < 10) {
            this.mediaFinal = this.mediaParcial
            //situacao reprovado
        } else if (this.mediaParcial && this.mediaParcial >= 60) {
            this.mediaFinal = this.mediaParcial
            //situacao aprovado
        }
        return mf
    }

    obterSituacao(): Situacao {
        return this.situacao
    }
}
