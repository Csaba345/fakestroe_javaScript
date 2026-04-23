export default class User{
    constructor(){}

    getAdat(){
        fetch(vegpont)
            .then(response => response.json())
            .then(data => console.log(data));
            
    }
}