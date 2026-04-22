const cds = require("@sap/cds")
const {ConnectBackend} = require('../lib/ConnectionHandler');
module.exports = cds.service.impl(function(){
    const{VH_CountrySet} = this.entities;
    this.on('READ',VH_CountrySet,ConnectBackend);
})