const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');


const express = require('express');
const cors = require('cors');
const app = express()
const port = 5000
require('dotenv').config()
app.use(express.json());
app.use(cors());


app.get('/', (req, res) => {
  res.send('Hello World its Brazil!')
})





const uri = process.env.MONGO_DB_URI;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const database = client.db("rent_nest_db");
    const addPropertyCollection = database.collection("add_property");

    app.get('/api/addProperty', async (req, res) => {
      const query = {};
      if(req.query.owner){
        query.owner = new ObjectId(req.query.owner);
      }
      if(req.query.status){
        query.status = req.query.status;
      }
      const cursor = addPropertyCollection.find(query);
      const result = await cursor.toArray();
      res.send(result);
    });

    app.post('/api/addProperty', async (req, res) => {
      const property = req.body;
      const result = await addPropertyCollection.insertOne(property);
      res.send(result);
    });






    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);





app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})