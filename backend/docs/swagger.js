const swaggerJsDoc = require("swagger-jsdoc");

const options = {

    definition: {
        openapi: "3.0.0",
        
        info: {
            title: "Api Reportes Escolares",
            version: "1.0.0",
            description: "Documentacion de la API de Reportes Escolares",
        },

        servers: [
            {
                url: "http://localhost:5000",
            }
        ]
    },

    apis: ["./routes/*.js"],

};

const swaggerSpec = swaggerJsDoc(options);

module.exports = swaggerSpec;