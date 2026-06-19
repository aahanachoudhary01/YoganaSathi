const mongoose = require("mongoose");

const schemeSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    name: String,
    name_hindi: String,
    category: String,
    level: String,
    ministry: String,
    benefit: String,
    description_hindi: String,

    eligibility: {
        type: mongoose.Schema.Types.Mixed
    },

    documents_required: [String],

    how_to_apply: String,

    official_link: String,

    source_citations: [String],

    verified_date: String
});

const Scheme = mongoose.model("Scheme", schemeSchema);

module.exports = Scheme;