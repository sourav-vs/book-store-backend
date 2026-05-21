const books = require('../model/bookModel');
const stripe = require('stripe')(process.env.SECRETKEY);

// add book

exports.addBookController = async (req, res) => {
    console.log('inside book controller');

    const { title, author, noOfPages, imageUrl, price, discountPrice, abstract, publisher, language, isbn, category } = req.body
    const userId = req.payload
    console.log("----------------");

    console.log(req.files);
    console.log(req.body);

    console.log("----------------");

    var uploadImg = []
    req.files.map(item => uploadImg.push(item.filename))
    try {

        const existingBook = await books.findOne({ title, userId })
        if (existingBook) {
            // console.log("++++++++++++++++++++");
            res.status(401).json("You have already added the book")
        }
        else {
            // console.log("--------------");

            const newBook = new books({ title, author, noOfPages, imageUrl, price, discountPrice, abstract, publisher, language, isbn, category, userId, uploadImg })
            await newBook.save()

            // console.log(newBook);
        }
    } catch (err) {
        res.status(500).json(err)
    }
}

// get home books

exports.getHomeBookController = async (req, res) => {
    console.log("inside get book controller");

    try {

        const homeBooks = await books.find().sort({ _id: -1 }).limit(4)
        res.status(200).json(homeBooks)

    } catch (err) {
        res.status(500).json(err)

    }

}

// get all books
exports.getAllBookController = async (req, res) => {
    console.log("inside get all-book controller");
    const userId = req.payload
    const searchKey = req.query.search

    try {

        const allBooks = await books.find({ title: { $regex: searchKey, $options: "i" }, userId: { $ne: userId } })
        res.status(200).json(allBooks)

    } catch (err) {
        res.status(500).json(err)

    }
}

// get book corresponding to the id
exports.getBookIdController = async (req, res) => {
    console.log("inside getBookIdController");

    const { id } = req.params

    try {

        const BookDetails = await books.find({ _id: id })
        res.status(200).json(BookDetails)

    } catch (err) {
        res.status(500).json(err)

    }
}

// get user books
exports.getUserAddedBookController = async (req, res) => {
    console.log("inside getUserAddedBookController");
    const userId = req.payload

    try {

        const allbooks = await books.find({ userId })
        res.status(200).json(allbooks)

    } catch (err) {
        res.status(500).json(err)

    }
}

// get all books by admin
exports.getAdminBookController = async (req, res) => {
    console.log("inside getAdminBookController");

    try {

        const allbooks = await books.find()
        res.status(200).json(allbooks)

    } catch (err) {
        res.status(500).json(err)

    }
}

// update book status
exports.updateBookStatusController = async (req, res) => {
    console.log("inside updateBookStatusController");

    const { id } = req.params

    try {

        const updatedDoc = await books.findByIdAndUpdate({ _id: id }, { status: 'Approved' }, { new: true })
        res.status(200).json(updatedDoc)

    } catch (err) {
        res.status(500).json(err)

    }
}

// get all users
exports.getAllUsers = async (req, res) => {
    console.log("inside getAllUsers");
    try {

        const users = await books.find()
        res.status(200).json(users)

    } catch (err) {
        res.status(500).json(err)
    }
}

exports.deleteBookController = async (req, res) => {
    console.log("inside deleteBookController");
    const { id } = req.params
    try {
        await books.findByIdAndDelete({ _id: id })
        res.status(200).json("delete successfully")
    } catch (err) {
        res.status(500).json(err)
    }

}

exports.bookPaymentController = async (req, res) => {
    console.log("inside bookPaymentController");

    const { id } = req.params
    const userId = req.payload
    console.log("USER ID:", userId)

    try {

        const bookDetails = await books.findById({ _id: id })
        const line_items = [{
            price_data: {
                currency: 'usd',
                product_data: {
                    name: bookDetails.title,
                    description: `${bookDetails.author}||${bookDetails.publisher}`,
                    images: [`${bookDetails.imageUrl}`],
                    metadata: {
                        title: bookDetails.title, author: bookDetails.author, imageUrl: bookDetails.imageUrl, price: bookDetails.price
                    }
                },
                unit_amount: Math.round(bookDetails.price * 100)
            },
            quantity: 1
        }]

        const session = await stripe.checkout.sessions.create({
            payment_method_types:['card'],
            line_items,
            mode: 'payment',
            success_url:'http://localhost:5173/payment-success',
            cancel_url:'http://localhost:5173/payment-error'
        });
         bookDetails.status = 'Sold'
        bookDetails.bought = userId
        await bookDetails.save()
        console.log(session);
        res.status(200).json({checkoutURL:session.url})
        

    } catch (err) {
        res.status(500).json(err)
    }

}

exports.getPurchasedBookController=async(req,res)=>{
    console.log("inside getPurchasedBookController");

    const userId=req.payload
    console.log(req.payload);
    

    try {

        const BookDetails = await books.find({ bought:userId })
        res.status(200).json(BookDetails)

    } catch (err) {
        res.status(500).json(err)

    }
    
}