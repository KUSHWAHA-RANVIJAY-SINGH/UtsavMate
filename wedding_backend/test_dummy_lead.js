const mongoose = require('mongoose');

// Need to update the status to 'Pending' so it shows up in my dashboard to accept
async function testLead() {
  await mongoose.connect('mongodb+srv://ranvijaysinghgkp1:n6vRteuX5mE4tWFs@cluster0.bmsu1.mongodb.net/wedding_platform?retryWrites=true&w=majority', {
      useNewUrlParser: true,
      useUnifiedTopology: true
  });
  const db = mongoose.connection;
  
  // Update a lead for my vendor
  const result = await db.collection('leads').updateOne(
    { vendorId: new mongoose.Types.ObjectId("67aeafad67d983057e3f9a76") },
    { $set: { status: 'Pending', message: "Hi! Can you provide a quote for my wedding?" } }
  );
  
  console.log("Updated lead:", result);
  mongoose.disconnect();
}

testLead().catch(console.error);
