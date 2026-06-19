const mongoose=require('mongoose')
mongoose.connect("mongodb://blessy:blessy@ac-ziw7kle-shard-00-00.pr0lfml.mongodb.net:27017,ac-ziw7kle-shard-00-01.pr0lfml.mongodb.net:27017,ac-ziw7kle-shard-00-02.pr0lfml.mongodb.net:27017/?ssl=true&replicaSet=atlas-s3j6z3-shard-0&authSource=admin&appName=Cluster0")
.then(() => {
    console.log('Connected!')
})
.catch((err) => {
    console.log(err)
})