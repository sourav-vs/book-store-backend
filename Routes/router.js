const express = require('express')
const userController=require('../controllers/userController')
const jwtMiddleware=require('../middleware/jwtMiddleware')
const bookController=require('../controllers/bookController')
const multerMiddleware=require('../middleware/multerMiddleware')
const pdfmulterMiddleware=require('../middleware/pdfMulter')
const jobController=require('../controllers/jobController')

const router=express.Router()

router.post('/register',userController.registerController)

router.post('/login',userController.loginController)

router.post('/google-login',userController.googleLoginCOntroller)

router.get('/home-books',bookController.getHomeBookController)

router.get('/all-books',jwtMiddleware,bookController.getAllBookController)

router.get('/user-books',jwtMiddleware,bookController.getUserAddedBookController)


router.post('/add-book',jwtMiddleware,multerMiddleware.array('uploadImg',3),bookController.addBookController)

router.get('/view-book/:id',jwtMiddleware,bookController.getBookIdController)

// ---------------ADMIN---------------
router.get('/admin-books',jwtMiddleware,bookController.getAdminBookController)

// update
router.put('/update/book-status/:id',jwtMiddleware,bookController.updateBookStatusController)

// get all users
router.get('/all-users',jwtMiddleware,bookController.getAllUsers)

// apply jobs
router.post('/apply-job',jwtMiddleware,pdfmulterMiddleware.single('resume'),jobController.applyJobController)

// get applied applicants jobs
router.get('/applied-jobs',jwtMiddleware,jobController.getApplyJobController)

// add job post
router.post('/add-jobs',jwtMiddleware,jobController.jobPostController)

// get all jobs
router.get('/all-jobs',jwtMiddleware,jobController.getAllJobsController)

// delete job by id
router.delete('/delete-job/:id',jwtMiddleware,jobController.deleteJobController)

// ADMIN PROFILE
router.put('/admin-profile-edit',jwtMiddleware,multerMiddleware.single('profile'),userController.editAdminProfile)

// edit admin profile
router.put('/user-profile-edit',jwtMiddleware,multerMiddleware.single('profile'),userController.editUserProfile)

// delete book
router.delete("/delete-book/:id",jwtMiddleware,bookController.deleteBookController)

// to make payment
router.put('/make-payment/:id',jwtMiddleware,bookController.bookPaymentController)

// get purchased book details
router.get('/purchased-book',jwtMiddleware,bookController.getPurchasedBookController)

module.exports=router