export default class Termekek{
    #obj=[]
    constructor(list,szuloElem){
        this.#obj=list
        this.szuloElem=szuloElem
        this.megjelenit()
    }
    megjelenit(){
        this.#obj.forEach((termek)=> {
            new Termek(termek,this.szuloElem)
        });
    }
}