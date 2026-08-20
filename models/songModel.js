const mongoose = require('mongoose');
const songSchema = new mongoose.Schema({
    song_name: {type:String,required:true},
    artist: {type:String,required:true},
    lyrics: {type:String,required:true},
    about: {type:String,required:true},
    youtube_link: {type:String, default:''},
    spotify_link: {type:String, default:''},
    picture:{type:String,required:true},
    genre: {type:String, default:'Other'},
    year: {type:Number, min: 1900, max: 2100}

}); 
module.exports = mongoose.model ('Song',songSchema);