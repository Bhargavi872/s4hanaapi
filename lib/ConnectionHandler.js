const cds = require('@sap/cds')
async function ConnectBackend(req){
    const backConnection = await cds.connect.to('gwsample');
    const tx = backConnection.tx(req);
    return tx.run(req.query);
}
module.exports = {
    ConnectBackend
}