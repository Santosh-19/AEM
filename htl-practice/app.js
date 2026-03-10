const fs = require("fs");
const Handlebars = require("handlebars");

const templateSource = fs.readFileSync("template.hbs", "utf8");
const data = JSON.parse(fs.readFileSync("data.json", "utf8"));

const template = Handlebars.compile(templateSource);

const result = template(data);

console.log(result);