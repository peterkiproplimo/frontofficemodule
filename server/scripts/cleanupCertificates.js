import mongoose from "mongoose";
import Certificate from "../models/Certificate.js";
import fs from "fs";
import path from "path";

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/elimurise");
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

// Cleanup orphaned certificates
const cleanupOrphanedCertificates = async () => {
  try {
    console.log("Starting cleanup of orphaned certificate records...");
    
    const certificates = await Certificate.find({});
    let cleanedCount = 0;
    const orphanedCertificates = [];

    for (const certificate of certificates) {
      if (certificate.certificateFile && certificate.certificateFile.filename) {
        const filePath = path.join('uploads', 'certificates', certificate.certificateFile.filename);
        
        if (!fs.existsSync(filePath)) {
          orphanedCertificates.push({
            id: certificate._id,
            filename: certificate.certificateFile.filename,
            certificateName: certificate.certificateName
          });
          
          // Delete the orphaned record
          await Certificate.findByIdAndDelete(certificate._id);
          cleanedCount++;
          console.log(`Deleted orphaned certificate: ${certificate.certificateName} (${certificate.certificateFile.filename})`);
        }
      }
    }

    console.log(`\nCleanup completed!`);
    console.log(`Removed ${cleanedCount} orphaned certificate records.`);
    
    if (orphanedCertificates.length > 0) {
      console.log("\nOrphaned certificates that were removed:");
      orphanedCertificates.forEach(cert => {
        console.log(`- ${cert.certificateName} (${cert.filename})`);
      });
    } else {
      console.log("No orphaned certificates found.");
    }

  } catch (error) {
    console.error("Error during cleanup:", error);
  } finally {
    await mongoose.connection.close();
    console.log("Database connection closed.");
  }
};

// Run the cleanup
connectDB().then(() => {
  cleanupOrphanedCertificates();
});
