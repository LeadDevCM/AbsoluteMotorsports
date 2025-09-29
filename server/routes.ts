import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, phone, serviceType, vehicleMake, vehicleModel, vehicleYear, message } = req.body;
      
      // Validate required fields
      if (!name || !email || !phone || !message) {
        return res.status(400).json({
          error: "Missing required fields: name, email, phone, and message are required"
        });
      }

      // Log the submission (in a real app, this would save to database or send email)
      const contactSubmission = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        name,
        email,
        phone,
        serviceType: serviceType || 'General Service',
        vehicleMake: vehicleMake || 'Not specified',
        vehicleModel: vehicleModel || 'Not specified', 
        vehicleYear: vehicleYear || 'Not specified',
        message,
        status: 'new'
      };

      console.log('🎯 NEW CONTACT SUBMISSION:', JSON.stringify(contactSubmission, null, 2));
      
      // In a real implementation, you would:
      // 1. Save to database: await storage.insertContactSubmission(contactSubmission);
      // 2. Send email notification to business owner
      // 3. Send confirmation email to customer
      
      return res.status(200).json({
        success: true,
        message: "Contact form submitted successfully",
        submissionId: contactSubmission.id
      });
      
    } catch (error) {
      console.error('❌ Contact form submission error:', error);
      return res.status(500).json({
        error: "Failed to submit contact form. Please try again."
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
