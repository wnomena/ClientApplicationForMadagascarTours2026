const { Contact } = require("../Modes/models");
const { StandardContact } = require("../Modes/PosterForContact")
/**
 * @param {StandardContact} data
 * @returns {ResponseOfFunction}
 */
 function InsertContact(data) {
    try {
        if(data instanceof StandardContact) {
            const before_push = Contact.build({
                name : data.name,
                subject : data.subject,
                body : data.body,
                number : data.number,
                begining : data.begining,
                number_of_person : data.number_of_person,
                circuit_id : data.circuit_id,
                Completed : data.Completed
            })
        before_push.save()
        return new ResponseOfFunction(1,"Action done")
    } else return new ResponseOfFunction(0,"The parameter don't respect the correct format")
    } catch (error) {
        return new ResponseOfFunction(0,`There are some error like: ${error}`)
    }
}

class ResponseOfFunction {

/**
 * @param {string} message
 * @param {number} status
 */
    constructor(status,message) {
        this.status = status,
        this.message = message
    }
}
module.exports = {
    InsertContact : InsertContact
}