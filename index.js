const express = require("express")
const FileUpload = require("express-fileupload")
const {sequelize, Circuit} = require("./Modes/models")
const {InsertContact} = require("./Presenter/setter")
const {RecuperationDeCircuitEtDetails} = require("./Presenter/getter")
const {TypeOfData} = require("./Modes/CircuitTypeForAll")
const { StandardContact } = require("./Modes/PosterForContact")
const cors = require("cors")
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use(cors({
    credentials : true,
    origin : "http://localhost:8443",
    methods : ["GET","POST"]
}))
app.use(FileUpload({
    createParentPath : false
}))
const port = 5002
sequelize.authenticate()
    .then(() => 
        sequelize.sync())
            .then(() => {
            const list_of_value = RecuperationDeCircuitEtDetails()
            const SynchronisedData = new TypeOfData()
            list_of_value.then((value) => {
                SynchronisedData.Initialize(value)
            })
            app.route("/")
                    .get(async(req,res) => { res.json(SynchronisedData.Getter())})
                    .post(async(req,res) => { 
                        const Formulaire = req.body
                        const BooleanResult = InsertContact(StandardContact(name=Formulaire["name"],subject=Formulaire["subject"] ? Formulaire["subject"] : undefined,body=Formulaire["body"],number=Formulaire["number"] ? Formulaire["number"] : undefined,begining=Formulaire["begining"] ? Formulaire["begining"] : undefined,number_of_person=Formulaire["number_of_person"] ? parseInt(Formulaire["number_of_person"]) : undefined,circuit_id=Formulaire["circuit_id"] ? parseInt(Formulaire["circuit_id"]) : undefined,Completed=parseInt(Formulaire["Completed"])))
                        if(BooleanResult.status) return res.json("")
                        else return res.status(400).json("")   
                })
        setInterval(() => { SynchronisedData.Setter(RecuperationDeCircuitEtDetails()) }, 1000*60*30);
        app.listen(port,() => console.log("ça marche"))
        }).catch((e) => error(e))
function error(e) {
    throw new Error( `Quelques chose s'est mal passé avec la base de données : ${e}`)
}