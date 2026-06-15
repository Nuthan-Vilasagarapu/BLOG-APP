import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

let posts=[]

app.get("/", (req, res) => {
    res.render("index.ejs",{posts: posts})
});

app.get("/create", (req, res)=>{
    res.render("create.ejs")
});

app.post("/submit-post",(req,res)=>{
    const { title, content, author } = req.body;
    posts.push({ title, content, author });
    res.redirect('/'); 
})

app.get("/delete", (req, res)=>{
    res.render("delete.ejs")
});

app.post("/delete-post",(req,res)=>{
    const { title, author } = req.body;
    for(var i=0;i<posts.length;i++){
        if(posts[i].title===title && posts[i].author===author){
            posts.splice(i,1);
            break
        }
    }
    res.redirect('/'); 
})

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

