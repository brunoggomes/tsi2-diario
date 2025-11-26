export class Estudante {
    private _nome: string = ''
    private _matricula: string = ''

    constructor(nm: string, mat: string) {
        this.nome = nm
        this.matricula = mat
    }
    
    public get nome(): string {
        return this._nome
    }
    public set nome(value: string) {
        this._nome = value
    }

    public get matricula(): string {
        return this._matricula
    }
    public set matricula(value: string) {
        this._matricula = value
    }
}
