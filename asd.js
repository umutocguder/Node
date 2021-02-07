create-react-app dosya
cd dosya
npm start 

hazır projeyi açmak için
cd dosya
npm i
npm start


npm i
npm run dev

server
nodemon index.js



dosyaları oluştur
node app.js gibi bit. komutla çalıştır dosyayı
console.log('asd');


const total=sum(3,4);
console.log(total);

function sum(a,b) {
  return a+b;
// let -> süreyle ilgili
//const diğer dönmeler
}

function

console.log("PROCESS:", process);
const helpers = require('./helpers');

const total=helpers.sum(3,4);
console.log(total);


function sum(a,b) {
  return a+b;
// let -> süreyle ilgili
//const diğer dönmeler
}
module.exports = {sum};


arrow fonks simplfy

helpers
exports.sum = (a,b) => a+b;



simplfy one more
app
const {sum} = require('./helpers');
const total=sum(3,4);
console.log(total);



local host

const {sum} = require('./helpers');
const http = require('http');
const total=sum(3,4);
const server = http.createServer((req,res)=>{

  res.end("node js öğreniyorum");
});

server.listen(3000);
console.log(total);



her upatemin olması için npm indirip onu krudum
dev ismini verdim npm run dev yazınca geliyor
{
  "name": "basic",
  "version": "1.0.0",
  "description": "",
  "main": "app.js",
  "scripts": {
    "dev": "nodemon app.js"
  },
  "author": "",
  "license": "ISC",
  "dependencies": {
    "nodemo": "^1.0.0"
  }
}


express npm i kullandım

const express = require('express')
const app = express()


app.get('/',(req,res)=>{
res.send("whatsap")


})
app.listen(3000);




bu derste basit şeylerin önce gerçekleştirildiği ve dosya okuma
/*

const express = require('express')
const app = express()


app.get('/',(req,res)=>{
res.send("whatsap")


})
app.listen(3000);
*/

const fs= require('fs')
const fileName="target.txt"



fs.readFile(fileName,(err,data)=>{
  if(err){

console.log(err);
}


    console.log(data.toString());
})
console.log('async ne onu öğrendik');




önce ilk denilen olur

const express = require('express')
const app = express()


app.get('/',(req,res)=>{
res.send("whatsap")


})
app.listen(3000);

const fs= require('fs')
const fileName="target.txt"

const data=fs.readFileSync(fileName)

console.log(data.toString());
console.log('sync ne onu öğrendik');




bunu niye yaptık anlamadım ama çalışıyor

const fs= require('fs')
const fileName="target.txt"
const errHandler =err=> console.log(err);
const dataHandler =data=> console.log(data.toString());

fs.readFile(fileName,(err,data)=>{

  if(err) errHandler(err);
  dataHandler(data);
});
console.log(' ne onu öğrendik');


burda uzun bir süre yazmadım bu arada db bağlama işlemi yaptım ve daha birçok büyük işlem
const express = require('express');
const app = express();
const mongoose = require("mongoose");
const morgan =require("morgan");
const dotenv =require("dotenv");
dotenv.config();

mongoose.connect(process.env.MONGO_URI,
    { useNewUrlParser:true}
    
     )
.then(()=> console.log('DB Connected'));
mongoose.connection.on('error',err=>{
    console.log('db eror: ${err.message}');
});

const postRoutes =require('./routes/post')
const myOwnMiddleware= (req,res,next) =>{console.log("middleware appllied") 
next()}
app.use(morgan("dev"));
app.use('/',postRoutes);

const port =process.env.PORT || 3000;
app.listen(port,()=>  {console.log("listening 3000")})




.env
MONGO_URI=mongodb+srv://umutocgdr:jordan2324@cluster0.19v0t.mongodb.net/<Cluster0>?retryWrites=true&w=majority
PORT=3000



routes/post.js

const express =require('express');
const postController = require('../controllers/post');

const router =express.Router();

router.get('/', postController.getPosts); 
module.exports = router;


models?/post.js
const mongoose = require("mongoose");

const postSchema =new mongoose.Schema({
    title:{

        type: String,
        required:"title is req",
        minlength:4 , 
        maxlength:150
    },
    body:{
        type: String,
        required:"title is req",
        minlength:4 , 
        maxlength:2000

    }

});

module.exports=mongoose.model("Post",postSchema)




controllers/posts


exports.getPosts=(req, res)=>{
    res.json({
        posts:
        [
            {title:'First Post'},
            {title:'Second Post'}

        ]

    });
}
