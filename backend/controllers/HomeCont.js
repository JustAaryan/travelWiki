const { destinations, provinces } = require("../src/destinations");

module.exports.home = function (req, res) {
    res.render("wiki", {
        provinces,
        destinations
    });
};
