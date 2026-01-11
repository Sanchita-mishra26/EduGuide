// controllers/chatbot.message.js
import Bot from "../models/bot.model.js";
import User from "../models/user.model.js";

export const Message = async (req, res) => {
  try {
    const { text } = req.body || {};
    console.log("Incoming text:", text);

    if (!text || !text.trim()) {
      return res.status(400).json({ error: "text cannot be empty" });
    }

    const user = await User.create({
      sender: "user",
      text: text.trim(),
    });

    const botResponses = {
      "hello": "Hi 👋 I’m EduGuide, your education loan assistant. How can I help you?",
  "education loan": "I can help you with eligibility, documents, interest rates, and application steps.",
  "loan eligibility": "Eligibility depends on course, institute, and admission status. Generally, you should be an Indian citizen with admission in a recognized course.",
  "documents required": "You’ll need admission proof, ID proof, income proof, parents' documents, and academic records.",
  "parents documents required": "Parents/guardians need to provide identity, address, income proof, and bank statements for co-applicant loans.",
  "cibil score": "A good CIBIL score increases your chances of loan approval. Banks usually check both student and parent's credit history.",
  "study abroad": "Education loans for abroad cover tuition fees, living expenses, and travel. You may also need additional documents like passport and admission letter.",
  "loan limit": "Most banks provide loans up to 20 lakh for domestic courses and higher for abroad, depending on collateral and course type.",
  "interest rates": "Interest rates vary by bank and scheme. For government schemes, rates can be as low as 8-10%, while private banks may charge 10-12%.",
  "repayment tenure": "Repayment can be 5-15 years depending on the loan amount. Some banks allow moratorium period till course completion.",
  "vidya lakshmi portal": "You can apply via Vidya Lakshmi portal: https://www.vidyalakshmi.co.in/ — register, choose bank, upload documents, and wait for approval.",
  "visit bank": "It’s recommended to visit the bank branch before finalizing to clarify queries and choose the right branch for loan processing.",
  "loan application steps": "1. Choose a bank 2. Check eligibility 3. Prepare documents 4. Apply online/offline 5. Wait for verification 6. Get sanction letter",
  "loan for technical courses": "Technical courses like engineering, MBA, and medical are preferred for education loans. Banks may ask for admission and course details.",
  "loan for non-technical courses": "Arts, commerce, or non-technical courses are eligible too, but banks may check course demand and institute credibility.",
  "documents checklist": "Admission letter, ID proof, address proof, income proof, passport photos, academic marksheets, co-applicant documents.",
  "loan processing time": "After submitting documents, banks usually take 7-15 working days to verify and sanction the loan.",
  "co-applicant needed": "Most loans require a co-applicant (parent/guardian) for security and credit check purposes.",
  "collateral required": "Loans above 4-7 lakh may require collateral (property or fixed deposits). Smaller loans are usually collateral-free.",
  "government schemes": "Government-backed education loans have lower interest rates and relaxed eligibility, e.g., Vidya Lakshmi scheme.",
  "tips for students": "Compare banks, check interest rates, visit branches, maintain a good credit score, keep all documents ready, and apply early.",
  "common mistakes": "Delaying application, missing documents, ignoring interest rates, not checking co-applicant eligibility, not visiting bank branches.",
  "bye": "Goodbye! Have a great day 👋",
  "thank you": "You're welcome! I’m always here to help with your education loan queries 😊"
    };

    const normalizedText = text.toLowerCase().trim();
    const botResponse =
      botResponses[normalizedText] || "sorry! i dont understand that!!";

    const bot = await Bot.create({
      text: botResponse,
    });

    return res.status(200).json({
      userMessage: user.text,
      botMessage: bot.text,
    });
  } catch (error) {
    console.error("error in message controller:", error);
    return res.status(500).json({ error: "internal server error" });
  }
};