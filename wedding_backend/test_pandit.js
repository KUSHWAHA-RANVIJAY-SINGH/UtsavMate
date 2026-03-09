require('dotenv').config();
const mongoose = require('mongoose');
const Vendor = require('./models/Vendor');

async function testPandit() {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/utsav_mate', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        
        const vendor = new Vendor({
            businessName: "Test Pandit",
            ownerName: "Ram Sharma",
            phone: "9999999999",
            password: "password123",
            serviceCategory: "Pandit & Ritual Services",
            pricingStartingAt: 1100,
            location: {
                district: "Ara",
                state: "Bihar",
                googleLocation: "Test Location"
            },
            status: "Approved",
            isVerified: true,
            experience: 15,
            languages: ["Sanskrit", "Hindi"],
            rituals: ["Wedding Puja (Vivah)", "Griha Pravesh (House Warming)"],
            vedShakha: "Rigveda",
            availability: "Full Time",
            serviceArea: ["Ara City", "Bhojpur District"],
            travelCharges: "₹500 for outstation",
            samagriArrangement: "I provide all samagri",
            feeStructure: {
                startingPrice: 2100,
                weddingPujaRange: "5100-11000",
                grihaPraveshRange: "2100-5100",
                otherRituals: "Varies"
            },
            certifications: "Acharya Degree"
        });

        await vendor.save();
        console.log("Successfully created test pandit:", vendor._id);
        
        // Cleanup
        await Vendor.findByIdAndDelete(vendor._id);
        console.log("Cleaned up test pandit.");
        
        process.exit(0);
    } catch (e) {
        console.error("Test failed:", e);
        process.exit(1);
    }
}

testPandit();
