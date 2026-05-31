const cds = require("sap/cds");

modeul.exports = async function (req, res) {
    const apiConnect = await cds.connect.to("jsonplaceholder");
    this.on("getToDos", async (req) => {
        const endPoint = req.data.id ? `/todos/${req.data.id}` : `/todos`;
        return await apiConnect.tx().get(endPoint);
    });
    this.on("createToDo", async (req) => {        
        return await apiConnect.tx().post(`/todos`, req.data);
    });
};