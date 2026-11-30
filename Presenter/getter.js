
const {Circuit , Included , Itineraire, Equipement, Adrenaline } = require("../Modes/models")

/**
 * 
 * @returns {Circuit[]}
 */
function RecuperationDeCircuitEtDetails() {
    return Circuit.findAll({include : [Included,Itineraire,Equipement,Adrenaline]})
}

module.exports = {
    RecuperationDeCircuitEtDetails : RecuperationDeCircuitEtDetails
}