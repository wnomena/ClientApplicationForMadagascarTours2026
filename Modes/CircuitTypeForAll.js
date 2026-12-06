const { Circuit } = require("./models");

class TypeOfData {
    /**
     * 
     * @param {Circuit[]} data - Ce paramettre devrait être de Type Circuit poue s'assurer de la sauvegarde qui se fera dans la classe
        @returns {void} - Comme tout constructeur, celui ci ne retourne rienù!
    */
    Initialize(data) {
        this.liste_of_data = this.typeOf(data)  
    }
    /**
     * 
     * @param {Circuit[]} data - Ce paramettre devrait être de Type Circuit poue s'assurer de la sauvegarde qui se fera dans la classe
     * @returns { Circuit[] }
     */
    typeOf(data) {
        let temp_data = []
        if(Array.isArray(data)) {
            if(Array.from(data).at(0) instanceof Circuit) {
                temp_data = [...data]
            }
        }
    return temp_data
    }
    /**
     * 
     * @param {Circuit[]} data - Ce paramettre devrait être de Type Circuit poue s'assurer de la sauvegarde qui se fera dans la classe
     * @returns { Circuit[] }
     */
    Getter() {
        console.log(this.liste_of_data)
        return this.typeOf(this.liste_of_data)
    }
    /**
     * 
     * @param {Circuit[]} data - Ce paramettre devrait être de Type Circuit poue s'assurer de la sauvegarde qui se fera dans la classe
     * @returns { Circuit[] }
     */
    Setter(data) {
        this.liste_of_data = this.typeOf(data)
    }
}

module.exports = {
    TypeOfData : TypeOfData
}