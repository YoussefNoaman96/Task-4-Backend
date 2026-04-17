//* Task : 
/*
Perform a series of MongoDB operations using Node.js async functions and MongoDB methods such as insertOne, insertMany, find, findOne, limit, countDocuments, updateOne, updateMany, and deleteMany. Display the results in the console.

1- Use insertOne to add 2 user documents to a collection. Each document should contain name, age, and city, and display the insertedId in the console.

2- Use insertMany to add at least 10 users to the same collection, ensuring that 5 of them have an age field set to 27. Display the number of inserted documents.

3- Use find to display all documents where the age is 27.

4- Use limit to display only the first 3 documents where the age is 27.

5- Use findOne to search for a user using the _id and display the user data if found.

6- Use countDocuments to count how many users have age = 27 and display the result.

7- Use updateOne with $set to update the name of a specific user and $inc to increase the age of that user. Display the number of modified documents.

8- Use updateMany with $inc to increase the age of all users by 5 years.

9- Use deleteOne to delete a user using the _id and display the number of deleted documents.

10- Use deleteMany to delete all users that match a specific condition (for example: users with a certain age) and display the number of deleted documents using deletedCount.
*/

const { MongoClient , ObjectId } = require('mongodb');
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);
const dbName = "Task-4"

async function runTasks(){
    try {
        await client.connect();
        console.log("Connected Successfully To Server!");

        const db = client.db(dbName);
        const users = db.collection('users');

        // --------------------------------------------------
        // await insertOne(users)
        await insertMany(users)
        // await find(users)
        // await limit(users)
        // await findOne(users , "69e25bbc7a94a4c98758a32d")
        // await countDocuments(users)
        // await updateOne(users , "69e25bbc7a94a4c98758a32d")
        // await updateMany(users)
        // await deleteOne(users , "69e25bbc7a94a4c98758a32d")
        await deleteMany(users)
    }
    catch(error) {
        console.error(error)
    }
}
runTasks()
 
// -------------------------------------------------
// 1- Use insertOne to add 2 user documents to a collection. Each document should contain name, age, and city, and display the insertedId in the console.
async function insertOne(users) {
    const result1 = await users.insertOne({
        name : "youssef",
        age : 20,
        city : "cairo"
    })
    const result2 = await users.insertOne({
        name : "youssef",
        age : 20,
        city : "cairo"
    })
    
    console.log("Inserted Document ID:", result1.insertedId);
    console.log("Inserted Document ID:", result2.insertedId);
} 
// ---------------------------------------------------
// 2- Use insertMany to add at least 10 users to the same collection, ensuring that 5 of them have an age field set to 27. Display the number of inserted documents.
async function insertMany(users) {
    const result = await users.insertMany([
        { name: "youssef", age: 20, city: "cairo" },
        { name: "mohamed", age: 21, city: "cairo" },
        { name: "ibrahem", age: 22, city: "cairo" },
        { name: "noaman", age: 23, city: "cairo" },
        { name: "ali", age: 24, city: "cairo" },
        { name: "anas", age: 27, city: "cairo" },
        { name: "omar", age: 27, city: "cairo" },
        { name: "hend", age: 27, city: "cairo" },
        { name: "khaled", age: 27, city: "cairo" },
        { name: "hassan", age: 27, city: "cairo" }
    ])
    console.log("Number of Inserted Documents : " , result.insertedCount);
} 
// --------------------------------------------------------
//3- Use find to display all documents where the age is 27.
async function find(users) {
    const result = await users.find({age : 27}).toArray();
    console.log("Users with age 27:", result);
} 
// --------------------------------------------------------
//4- Use limit to display only the first 3 documents where the age is 27.
async function limit(users) {
    const result= await users.find({age : 27}).limit(3).toArray();
    console.log("First 3 Users with age 27:", result);
}
// --------------------------------------------------------
//5- Use findOne to search for a user using the _id and display the user data if found.
async function findOne(users , id) {
    const result = await users.findOne({_id : new ObjectId(id)});

    if(result) {
        console.log("User Found:", result);
    }else {
        console.log("User Not Found");
    }
}
// --------------------------------------------------------
// 6- Use countDocuments to count how many users have age = 27 and display the result.
async function countDocuments(users) {
    const count = await users.countDocuments({age : 27});
    console.log("Number of Users with age 27:", count);
}
// --------------------------------------------------------
// 7- Use updateOne with $set to update the name of a specific user and $inc to increase the age of that user. Display the number of modified documents.
async function updateOne(users , id){
    const result = await users.updateOne({
        _id : new ObjectId(id)
    },
    {
        $set : {name : "Youssef Noaman"},
        $inc : {age : 25}
    }
)
    console.log("Number of Modified Documents:", result.modifiedCount);
}
// -------------------------------------------------------------
// 8- Use updateMany with $inc to increase the age of all users by 5 years.
async function updateMany(users){
    const result = await users.updateMany({} , {
        $inc : {age : 5}
    })
}
// -------------------------------------------------------------
// 9- Use deleteOne to delete a user using the _id and display the number of deleted documents.
async function deleteOne(users , id) {
    const result = await users.deleteOne({_id : new ObjectId(id)});
    console.log("Number of Deleted Documents:", result.deletedCount);
}
// -------------------------------------------------------------
// 10- Use deleteMany to delete all users that match a specific condition (for example: users with a certain age) and display the number of deleted documents using deletedCount.
async function deleteMany(users) {
    const result = await users.deleteMany({age : 27});
    console.log("Number of Deleted Documents:", result.deletedCount);
}
// ------------------------------- End of task ------------------------------