"use server";

export async function sendValentineResponse(message: string) {
    const webhookUrl = process.env.WHATSAPP_WEBHOOK_URL_ME; // Only notify YOU

    if (!webhookUrl) {
        console.warn("WHATSAPP_WEBHOOK_URL_ME is not set.");
        return { success: false, message: "Webhook URL missing" };
    }

    try {
        const urlObj = new URL(webhookUrl);

        // We append the message she wrote to the URL
        // TextMeBot/CallMeBot format: &text=Your+Message
        // We replace any existing text param with her message
        urlObj.searchParams.set("text", `She wrote: "${message}" ❤️`);

        const res = await fetch(urlObj.toString(), { method: "GET" });
        const resText = await res.text();

        console.log("Webhook Response Status:", res.status);
        console.log("Webhook Response Body:", resText);

        if (!res.ok) {
            throw new Error(`Webhook Error: ${res.status} ${resText}`);
        }

        // Some APIs returns 200 but with error in text
        // TextMeBot/CallMeBot usually returns "Message Queued" or similar on success
        if (resText.toLowerCase().includes("error")) {
            throw new Error(`API Reported Error: ${resText}`);
        }

        return { success: true };
    } catch (error) {
        console.error("Webhook error:", error);
        return { success: false, error: String(error) };
    }
}
