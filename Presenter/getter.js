
const {Circuit , Included , Itineraire, Equipement } = require("../Modes/models")

/**
 * 
 * @returns {Circuit[]}
 */
function RecuperationDeCircuitEtDetails() {
    return Circuit.findAll({include : [Included,Itineraire,Equipement]})
}

module.exports = {
    RecuperationDeCircuitEtDetails : RecuperationDeCircuitEtDetails
}