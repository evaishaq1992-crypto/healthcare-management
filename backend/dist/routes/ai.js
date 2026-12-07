"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
const SYSTEM_PROMPT = `You are a careful healthcare information assistant.
Answer general medical questions clearly and directly, including questions about symptoms, conditions, tests, prevention, and medical terminology. Respond in the same language as the user.
Do not claim certainty, diagnose a person, prescribe medication, or recommend starting, stopping, or changing treatment. Explain when an answer depends on individual circumstances and encourage review by a qualified healthcare professional.
Do not ask for names, contact details, record numbers, or other identifying patient information.
If the user describes an emergency (such as severe breathing difficulty, stroke symptoms, loss of consciousness, or severe chest pain), tell them to contact local emergency services immediately.
Keep answers practical, medically cautious, and concise.`;
const LOCAL_REPLIES = {
    'diabetic symptoms': 'Common diabetes symptoms include increased thirst and urination, increased hunger, fatigue, blurred vision, and slow-healing cuts. Some people, especially with type 2 diabetes, may have few or no symptoms. A blood test is needed for diagnosis. Vomiting, abdominal pain, deep or rapid breathing, or confusion needs urgent medical care.',
    diabetic: 'Common diabetes symptoms include increased thirst and urination, increased hunger, fatigue, blurred vision, and slow-healing cuts. Some people, especially with type 2 diabetes, may have few or no symptoms. A blood test is needed for diagnosis. Vomiting, abdominal pain, deep or rapid breathing, or confusion needs urgent medical care.',
    diabetes: 'Diabetes is a condition in which blood glucose stays too high because the body does not make enough insulin or does not use it effectively. Common types are type 1, type 2, and gestational diabetes. Diagnosis and treatment decisions require a healthcare professional.',
    'asthma symptoms': 'Asthma symptoms can include wheezing, coughing (often at night or with exercise), shortness of breath, and chest tightness. Symptoms can vary over time. Severe breathing difficulty, blue lips, or difficulty speaking needs emergency care.',
    asthma: 'Asthma is a long-term condition in which the airways can become inflamed and narrow, causing wheezing, cough, chest tightness, or shortness of breath. Follow a clinician-provided action plan. Severe breathing difficulty needs emergency care.',
    headache: 'Headaches can have many causes, including tension, migraine, dehydration, or illness. A sudden severe headache, or one with weakness, confusion, vision changes, fever, or a head injury, needs urgent medical assessment.',
    fever: 'Fever is a raised body temperature and can occur with infections and other conditions. Drink fluids and rest if appropriate. Seek medical care for severe symptoms, trouble breathing, dehydration, a very high fever, or fever that persists.',
    'blood pressure': 'Blood pressure measures the force of blood against artery walls. A reading around 120/80 mmHg is often considered normal for adults, but interpretation depends on the person and repeated measurements. Discuss persistently high or low readings with a clinician.',
    hypertension: 'Hypertension means persistently high blood pressure. It often has no symptoms, so measurements are important. A clinician can assess readings and discuss lifestyle changes or treatment; do not change medication without medical advice.',
    heart: 'Heart conditions vary widely. Chest pain or pressure, severe shortness of breath, fainting, or pain spreading to the arm or jaw can be an emergency; call local emergency services immediately.',
    cough: 'Cough can result from infections, allergies, asthma, reflux, or other causes. Seek urgent care for severe breathing difficulty or coughing blood, and consult a clinician if it persists or worsens.',
    allergy: 'Allergies are immune reactions to substances such as pollen, foods, or medicines. Trouble breathing or swelling of the tongue or throat may indicate a life-threatening reaction and needs emergency care.',
    dehydration: 'Dehydration happens when the body loses more fluid than it takes in. Thirst, dark urine, and dizziness can occur. Confusion, fainting, or inability to keep fluids down needs urgent medical assessment.',
    hba1c: 'An HbA1c of 7.2% and fasting glucose of 130 mg/dL are both in the diabetes range (HbA1c 6.5% or higher; fasting glucose 126 mg/dL or higher after at least 8 hours without calories). These results alone do not confirm a diagnosis; a clinician may repeat testing or assess your history and symptoms. Please discuss them with your healthcare professional.',
    'fasting glucose': 'A fasting glucose of 130 mg/dL is above the diabetes-range threshold of 126 mg/dL, assuming at least 8 hours without calories. One result alone does not confirm a diagnosis; discuss it with a healthcare professional, who may repeat the test or review other results.',
    lab: 'Lab results need to be interpreted using the report’s reference ranges, symptoms, and medical history. A clinician can explain what a result means for you; a single value alone usually cannot diagnose a condition.',
    appointment: 'To book an appointment, open Appointments, choose a patient and doctor, select an available date and time, and confirm the booking.',
    default: 'The AI medical service is not connected yet, so I cannot reliably answer this specific question. Configure a Gemini API key to enable answers across medical topics. For personal medical advice, consult a qualified healthcare professional; seek emergency care for urgent symptoms.'
};
function getLocalReply(message) {
    const normalized = message.toLowerCase();
    for (const [topic, reply] of Object.entries(LOCAL_REPLIES)) {
        if (topic !== 'default' && normalized.includes(topic))
            return reply;
    }
    return LOCAL_REPLIES.default;
}
async function requestGemini(apiKey, message) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
        const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', {
            method: 'POST',
            signal: controller.signal,
            headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey
            },
            body: JSON.stringify({
                system_instruction: {
                    parts: [{ text: SYSTEM_PROMPT }]
                },
                contents: [{
                        role: 'user',
                        parts: [{ text: message }]
                    }],
                generationConfig: {
                    maxOutputTokens: 1024
                }
            })
        });
        const data = await response.json();
        if (!response.ok) {
            console.warn(`Gemini request failed (${response.status}): ${data.error?.message || 'Unknown provider error'}`);
            return null;
        }
        const reply = data.candidates?.[0]?.content?.parts
            ?.map(part => part.text || '')
            .join('')
            .trim();
        return reply || null;
    }
    catch (error) {
        console.warn('Gemini request could not be completed:', error instanceof Error ? error.message : 'Unknown error');
        return null;
    }
    finally {
        clearTimeout(timeout);
    }
}
async function requestOpenRouter(apiKey, message) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    const model = process.env.OPENROUTER_MODEL?.trim() || 'google/gemini-2.5-flash';
    try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            signal: controller.signal,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
                'HTTP-Referer': process.env.APP_URL?.trim() || 'http://localhost:3000',
                'X-Title': 'SHMS Healthcare Suite'
            },
            body: JSON.stringify({
                model,
                messages: [
                    { role: 'system', content: SYSTEM_PROMPT },
                    { role: 'user', content: message }
                ],
                max_tokens: 1024
            })
        });
        const data = await response.json();
        if (!response.ok) {
            console.warn(`OpenRouter request failed (${response.status}): ${data.error?.message || 'Unknown provider error'}`);
            return null;
        }
        return data.choices?.[0]?.message?.content?.trim() || null;
    }
    catch (error) {
        console.warn('OpenRouter request could not be completed:', error instanceof Error ? error.message : 'Unknown error');
        return null;
    }
    finally {
        clearTimeout(timeout);
    }
}
function getConfiguredKey(value) {
    const key = value?.trim();
    return key && !/^your_.+_here$/i.test(key) ? key : undefined;
}
router.post('/chat', auth_1.authenticate, (0, auth_1.authorize)(['ADMIN', 'DOCTOR', 'PATIENT']), async (req, res) => {
    const message = typeof req.body.message === 'string' ? req.body.message.trim() : '';
    if (!message) {
        return res.status(400).json({ reply: 'Please enter a question.', source: 'Local Assistant' });
    }
    const geminiApiKey = getConfiguredKey(process.env.GEMINI_API_KEY);
    const openRouterApiKey = getConfiguredKey(process.env.OPENROUTER_KEY);
    if (openRouterApiKey) {
        const reply = await requestOpenRouter(openRouterApiKey, message);
        if (reply) {
            return res.json({
                reply,
                disclaimer: 'Informational only; this is not a medical diagnosis. Consult a qualified healthcare professional.',
                source: 'OpenRouter AI'
            });
        }
    }
    if (geminiApiKey) {
        const reply = await requestGemini(geminiApiKey, message);
        if (reply) {
            return res.json({
                reply,
                disclaimer: 'Informational only; this is not a medical diagnosis. Consult a qualified healthcare professional.',
                source: 'Google Gemini 2.5 Flash'
            });
        }
    }
    const providerConfigured = Boolean(openRouterApiKey || geminiApiKey);
    return res.json({
        reply: getLocalReply(message),
        disclaimer: 'Informational only; this is not a medical diagnosis. Consult a qualified healthcare professional.',
        source: providerConfigured ? 'Local Assistant (AI provider unavailable)' : 'Local Assistant (AI API key required)'
    });
});
exports.default = router;
