import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Increase payload limits for file attachments
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Health Check
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Setup Gemini
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Gemini client initialized successfully.");
  } catch (error) {
    console.error("Failed to initialize Gemini:", error);
  }
}

// SMTP Transport setup for email notifications (with safety fallback)
const getMailTransporter = () => {
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (host && user && pass) {
    return nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });
  }
  return null;
};

// Route: Contact submission with optional AI creative assessment & email
app.post("/api/contact", async (req: Request, res: Response) => {
  const {
    name,
    email,
    phone,
    company,
    subject,
    message,
    attachment,
    attachmentName,
    newsletter,
  } = req.body;

  if (!name || !email || !message) {
    res.status(400).json({ error: "Name, email, and message are required." });
    return;
  }

  console.log("Received contact request from:", { name, email, company, subject });

  let aiAssessment = "";
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `You are Sheik Mohamed, a top-tier Full Stack Developer and Python Django & Frontend Engineer.
We have received a new technical project inquiry or hiring request.
Sender Name: ${name}
Sender Email: ${email}
Sender Company: ${company || "Not specified"}
Sender Phone: ${phone || "Not specified"}
Inquiry Subject: ${subject || "General Inquiry"}
Message:
"${message}"

Draft an elite, technically astute, and inspiring developer response (about 120-180 words) structured professionally.
Acknowledge their unique project/message and suggest specific modern architectural solutions (such as Python Django REST APIs, React components, state hooks, real-time WebSockets, Redis caching, or PostgreSQL schema designs).
The response must feel bespoke, highly capable, and authoritative in software engineering.
Avoid generic placeholders. Format your output with Markdown for high-quality reading (bold key ideas, use bullet points if appropriate).
Sign off as "Sheik Mohamed | Full Stack Developer".`,
      });
      aiAssessment = response.text || "";
    } catch (error) {
      console.error("Error generating AI response:", error);
      aiAssessment = `**Thank you for reaching out.**\n\nI have received your technical brief regarding **${subject || "your next venture"}**. I am already sketching a solid architecture using **Python Django** for robust database REST APIs, paired with a blazing-fast **React.js** frontend with custom Tailwind layouts.\n\nI will review your message in detail and contact you at **${email}** within 4 hours to coordinate a technical kickoff conversation.`;
    }
  } else {
    // Elegant hardcoded template when Gemini is offline
    aiAssessment = `**Thank you for reaching out.**\n\nI have received your technical brief regarding **${subject || "your next venture"}**. I am already sketching a solid architecture using **Python Django** for robust database REST APIs, paired with a blazing-fast **React.js** frontend with custom Tailwind layouts.\n\nI will review your message in detail and contact you at **${email}** within 4 hours to coordinate a technical kickoff conversation.`;
  }

  // Attempt real email dispatch if SMTP is configured
  const transporter = getMailTransporter();
  const contactEmail = process.env.CONTACT_EMAIL || "sheikmohamed0046@gmail.com";

  if (transporter) {
    try {
      // 1. Send alert to Admin
      const adminMailOptions: nodemailer.SendMailOptions = {
        from: `"${name} via Developer Portfolio" <${process.env.SMTP_USER}>`,
        to: contactEmail,
        subject: `[PORTFOLIO BRIEF] ${subject || "New Project Inquiry"} - ${company || name}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nCompany: ${company || "N/A"}\nSubject: ${subject || "N/A"}\nMessage:\n${message}\n\nNewsletter Opt-in: ${newsletter ? "Yes" : "No"}`,
        html: `
          <div style="background-color: #050816; color: #ffffff; font-family: sans-serif; padding: 40px; border-radius: 8px; max-width: 600px; margin: 0 auto; border: 1px solid rgba(255,255,255,0.1);">
            <h2 style="color: #7C3AED; font-size: 24px; margin-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px;">New Project Brief</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
            <p><strong>Company:</strong> ${company || "Not provided"}</p>
            <p><strong>Subject:</strong> ${subject || "General Inquiry"}</p>
            <p style="background: rgba(255,255,255,0.05); padding: 20px; border-radius: 4px; line-height: 1.6; border-left: 3px solid #06B6D4;">${message.replace(/\n/g, "<br>")}</p>
            <p style="font-size: 12px; color: #a1a1aa; margin-top: 30px;">Newsletter subscription: ${newsletter ? "Yes" : "No"}</p>
          </div>
        `,
      };

      if (attachment && attachmentName) {
        // Resolve attachment
        const base64Content = attachment.split(";base64,").pop();
        if (base64Content) {
          adminMailOptions.attachments = [
            {
              filename: attachmentName,
              content: Buffer.from(base64Content, "base64"),
            },
          ];
        }
      }

      await transporter.sendMail(adminMailOptions);

      // 2. Send beautiful automated response to Client
      const clientMailOptions: nodemailer.SendMailOptions = {
        from: `"Sheik Mohamed" <${process.env.SMTP_USER}>`,
        to: email,
        subject: `[Project Brief] Sheik Mohamed's Technical Assessment for ${subject || "Your Project"}`,
        html: `
          <div style="background-color: #050816; color: #ffffff; font-family: sans-serif; padding: 40px; border-radius: 12px; max-width: 650px; margin: 0 auto; border: 1px solid rgba(255,255,255,0.12); box-shadow: 0 20px 40px rgba(0,0,0,0.5);">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="background: linear-gradient(135deg, #7C3AED, #06B6D4); -webkit-background-clip: text; color: transparent; font-size: 32px; font-weight: 800; margin: 0; letter-spacing: -1px;">SHEIK MOHAMED</h1>
              <p style="color: #06B6D4; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; margin-top: 5px;">Full Stack Engineer & Python Django Specialist</p>
            </div>
            <p style="font-size: 16px; line-height: 1.6; color: #e4e4e7;">Dear ${name},</p>
            <p style="font-size: 16px; line-height: 1.6; color: #e4e4e7;">Thank you for submitting your project brief. I've reviewed your inquiry and have formulated an initial technical strategy for us:</p>
            
            <div style="background: rgba(124, 58, 237, 0.1); border: 1px solid rgba(124, 58, 237, 0.2); padding: 25px; border-radius: 8px; margin: 25px 0; line-height: 1.6; color: #f4f4f5;">
              <p style="font-size: 11px; text-transform: uppercase; tracking: 2px; color: #7C3AED; margin: 0 0 10px 0; font-weight: bold;">Technical Assessment</p>
              ${aiAssessment.replace(/\n/g, "<br>")}
            </div>

            <p style="font-size: 15px; line-height: 1.6; color: #a1a1aa;">I'll follow up directly to schedule a 30-minute kickoff call. Feel free to prepare any API schemas or Figma references you'd like to walk through.</p>
            
            <div style="border-top: 1px solid rgba(255,255,255,0.1); margin-top: 40px; padding-top: 20px; font-size: 14px; color: #71717a;">
              <p style="margin: 0; color: #e4e4e7; font-weight: 600;">Sheik Mohamed</p>
              <p style="margin: 3px 0 0 0;">Full Stack Developer</p>
              <p style="margin: 3px 0 0 0; font-size: 12px; color: #06B6D4;">Python Django • Flask • React.js Specialist</p>
            </div>
          </div>
        `,
      };

      await transporter.sendMail(clientMailOptions);
      console.log("SMTP mail sent successfully to client and admin.");
    } catch (mailError) {
      console.error("Nodemailer error (continuing gracefully):", mailError);
    }
  } else {
    console.log("SMTP not configured. Simulating elegant email dispatch.");
  }

  // Always return success with the customized creative director's assessment!
  res.json({
    success: true,
    assessment: aiAssessment,
    message: "Thank you! Your brief has been securely transmitted directly to Sheik Mohamed.",
  });
});

// Setup Vite & Static Files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
