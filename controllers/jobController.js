const jobs=require('../model/JobModel')
const applications=require('../model/appModel')

exports.jobPostController=async(req,res)=>{
    console.log("inside jobPostController");

    const {title,location,jType,salary,qualification,experience,description}=req.body

    const userId=req.payload
    try {

        const existingJob=await jobs.findOne({title})
        if(existingJob){
             res.status(401).json("You have already added this job post")
        }
        else{
            const newJob=new jobs({title,location,jType,salary,qualification,experience,description,userId})
            await newJob.save()
            res.status(200).json(newJob)
        }
        
    } catch (err) {
        res.status(500).json(err)
    }
}

exports.getAllJobsController=async(req,res)=>{
    console.log("inside getAllJobsController");
    const searchKey=req.query.search

    try {
        const allJobs=await jobs.find({title:{$regex:searchKey,$options:"i"}})
        res.status(200).json(allJobs)
    } catch (err) {
        res.status(500).json(err)
    }
}

exports.deleteJobController=async(req,res)=>{
    console.log("inside deleteJobController");
    const {id}=req.params
    try {
        await jobs.findByIdAndDelete({_id:id})
        res.status(200).json("delete successfully")
    } catch (err) {
        res.status(500).json(err)
    }
    
}

exports.applyJobController=async(req,res)=>{
    console.log("inside applyJobController");
    const {fullname,jobTitle,qualification,email,phone,coverLetter}=req.body
    const userId=req.payload
    const resume=req.file.filename
    try {

        const existingApp=await applications.findOne({jobTitle,userId})
        if(existingApp){
            res.status(409).json("Already Applied")
        }else{
            const newApplicant=new applications({fullname,jobTitle,qualification,email,phone,coverLetter,userID:userId,resume})
            await newApplicant.save()
            res.status(200).json(newApplicant)
        }
        
    } catch (err) {
        res.status(500).json(err)
    }
    
}

exports.getApplyJobController=async(req,res)=>{
    console.log("inside getApplyJobController");
    const searchKey=req.query.search

    try {

        const allApplicants=await applications.find({jobTitle:{$regex:searchKey,$options:"i"}})
        res.status(200).json(allApplicants)
        
    } catch (error) {
        res.status(500).json(error)
    }
}

