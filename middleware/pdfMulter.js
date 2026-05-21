const multer=require('multer')

const storage=multer.diskStorage({
    // path to store file 
    destination:(req,file,callback)=>{
        callback(null,'./pdfUploads')
    },
    // name in which file is stored
    filename:(req,file,callback)=>{
        callback(null,`resume-${file.originalname}`)
    }
})

const fileFilter=(req,file,callback)=>{

    if(file.mimetype=='application/pdf'){
        callback(null,true)
    }
    else{
        cb(null,false)
        return cb(new Error("Accept only pdf files"))
    }
}

const pdfmulterconfig=multer({
    storage,
    fileFilter
})

module.exports=pdfmulterconfig