class StandardContact {
    /**
     * @param { string } name - Le nom complet de la personne qui contact 
     * @param { string | undefined } subject - Le Sujet du contact Vue.config.silent = 
     * @param { string } body - La raison de la prise de contact du client
     * @param { string | undefined } number - Le numero de contact du client qui souhaite contacter
     * @param { string | undefined } begining -  La date de début du voyage à faire par le client
     * @param { number | undefined } number_of_person - Le nombre de personne souaitant voyager avec cette personne
     * @param { number | undefined} circuit_id - Identifiant du circuit qui est rattaché à RecuperationDeCircuitEtDetails
     * @param { number} [Completed=1] - Le statut du contact client 
     */
    constructor(name,subject = undefined,body,number = undefined,begining = undefined,number_of_person = undefined,circuit_id = undefined,Completed = 1) {
        this.name = name
        this.subject = subject
        this.body = body
        this.number = number
        this.begining = begining
        this.number_of_person = number_of_person
        this.circuit_id = circuit_id
        this.Completed = Completed
    }
}

module.exports = {
    StandardContact : StandardContact
}