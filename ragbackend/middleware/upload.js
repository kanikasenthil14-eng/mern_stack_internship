import multer from "multer";

//store PDF temporarily in memory
const storage=multer.memoryStorage();

//Accept only PDF files
const upload=multer({
    storage,

    limits: {
        fileSize: 5 * 1024 * 1024 //5mb max file size
    },

    fileFilter:(req,file,cb)=>{
        if(file.mimetype==='application/pdf'){
            cb(null,true);
        }else{
            cb(new Error("Only PDF files allowed"));
        }
    }
});

export default upload;