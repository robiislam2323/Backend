const express = require('express')
const mongoose = require('mongoose');
const User = require("./model/userModel")
const Student = require("./model/studentModel")
const Teacher = require("./model/teacherModel");
var cors = require('cors')
const multer = require("multer");
const bookModel = require("./model/bookModel");
const app = express() 


app.use(cors())
app.use(express.json());
app.use('/uploads', express.static('uploads'))

mongoose.connect('mongodb+srv://SRM:X7sIwtv61S40JP1U@cluster0.wdnyi7x.mongodb.net/srm?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('Connected!'));

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname );
    console.log(file)
  },
});

const upload = multer({ storage: storage });

app.post("/uploadbook", upload.single("avatar"), function (req, res, next) {
  console.log("hello")
  let book = new bookModel({
    name: req.body.name,
    department: req.body.department,
    writer: req.body.writer,
    serial: req.body.serial,
    url: req.file.path,
  }).save()
  res.send("Book uploaded")
});

app.get("/allbook",async (req,res)=>{
  let data = await bookModel.find({})
  res.send(data)
})


app.post('/registration', async (req, res) => {
  let isUserExists = await User.findOne({email:req.body.email})
  if(isUserExists){
    return res.send(`${req.body.email} already Exists`)
  }
  let user = new User({
    username:req.body.username,
    email:req.body.email,
    password:req.body.password,

  }).save()

  res.send('Regisration successfull')

})
app.post('/login', async (req, res) => {
  let isUserExists = await User.findOne({email:req.body.email})
  if(!isUserExists){
    return res.send(`${req.body.email} not Found`)
  }

  if(isUserExists.password !== req.body.password){
    return res.send(`invalid credential`)
  }
  res.send({
    username: isUserExists.username,
    email: isUserExists.email
  })

})

app.post('/creatstudent', async (req, res) => {
    let student = new Student({
      studentname:req.body.studentname,
      departmentname :req.body.departmentname,
      studentid: req.body.studentid,
    }).save()
    
    res.send("Student Created")
});

app.get('/allstudent', async (req, res) => {
   let data = await Student.find({})
   res.send(data)
});

app.get('/student/:id', async (req, res) => {
   console.log(req.params.id)
   let data = await Student.find({_id: req.params.id})
   res.send(data)
});

app.patch('/student/:id', async (req, res) => {
   console.log(req.params.id)
   let data = await Student.findByIdAndUpdate({_id: req.params.id},{
    studentname:req.body.studentname,
    departmentname :req.body.departmentname,
    studentid: req.body.studentid,
   })
   res.send(data)
});

app.get('/teacher/:id', async (req, res) => {
   console.log(req.params.id)
   let data = await Teacher.find({_id: req.params.id})
   res.send(data)
});

app.patch('/teacher/:id', async (req, res) => {
   console.log(req.params.id)
   let data = await Teacher.findByIdAndUpdate({_id: req.params.id},{
    teachername: req.body.teachername,
    departmentname: req.body.departmentname,
    phonenumber: req.body.phonenumber,
   })
   res.send(data)
});


app.post('/creatteacher', async (req, res) => {
    let teacher = new Teacher({
      teachername: req.body.teachername,
      departmentname: req.body.departmentname,
      phonenumber: req.body.phonenumber,
    }).save()
    
    res.send("Teacher Created")
});

app.get('/allteacher', async (req, res) => {
   let data = await Teacher.find({})
   res.send(data)
});

app.post("/delete", async (req, res) => {
  try {
    const id = req.body.id;
    if (!id) return res.status(400).send("ID missing");
    
    await Student.findByIdAndDelete(id);
    res.status(200).send("Deleted successfully");
  } catch (err) {
    console.log(err);
    res.status(500).send(err);
  }
});

app.post("/deleteTeacher", async (req, res) => {
  try {
    const id = req.body.id;
    if (!id) return res.status(400).send("ID missing");
    
    await Teacher.findByIdAndDelete(id);
    res.status(200).send("Deleted successfully");
  } catch (err) {
    console.log(err);
    res.status(500).send(err);
  }
});







app.listen(8000)