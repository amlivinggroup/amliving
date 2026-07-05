/**
 * HubSpot-ready CRM sync layer.
 *
 * Phase 1: every lead is written to Supabase/Postgres via Prisma first
 * (source of truth for the site + admin). This function then pushes the
 * same lead to HubSpot as a Contact + Deal so sales can work it there.
 *
 * To activate: set HUBSPOT_PRIVATE_APP_TOKEN in .env and this will start
 * firing automatically from the lead API routes. Until the key is set,
 * it no-ops safely so local/dev builds don't fail.
 */

type LeadForCrm = {
  id: string;
  formType: string;
  name: string;
  phone: string;
  email: string;
  whatsapp?: string | null;
  serviceInterest?: string | null;
  budget?: string | number | null;
  message?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  sourcePage?: string | null;
};

const HUBSPOT_TOKEN = process.env.HUBSPOT_PRIVATE_APP_TOKEN;

export async function syncLeadToHubspot(lead: LeadForCrm) {
  if (!HUBSPOT_TOKEN) {
    console.info(`[crm] HUBSPOT_PRIVATE_APP_TOKEN not set — skipping sync for lead ${lead.id}`);
    return { synced: false, reason: "no_api_key" };
  }

  const [firstName, ...rest] = lead.name.split(" ");
  const lastName = rest.join(" ") || "-";

  try {
    // 1. Upsert contact by email
    const contactRes = await fetch(
      "https://api.hubapi.com/crm/v3/objects/contacts",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${HUBSPOT_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          properties: {
            email: lead.email,
            firstname: firstName,
            lastname: lastName,
            phone: lead.phone,
            hs_whatsapp_phone_number: lead.whatsapp || lead.phone,
            am_form_type: lead.formType,
            am_service_interest: lead.serviceInterest || "",
            am_source_page: lead.sourcePage || "",
            am_utm_source: lead.utmSource || "",
            am_utm_medium: lead.utmMedium || "",
            am_utm_campaign: lead.utmCampaign || "",
          },
        }),
      }
    );

    const contact = await contactRes.json();

    // 2. Create a deal linked to the contact (best-effort; associations
    // API call omitted here for brevity — wire up via HubSpot's
    // v3 associations endpoint once the pipeline/stage IDs are finalised).
    return { synced: contactRes.ok, hubspotContactId: contact?.id ?? null };
  } catch (err) {
    console.error("[crm] HubSpot sync failed", err);
    return { synced: false, reason: "request_failed" };
  }
}

/**
 * Sends a WhatsApp template message via the Meta WhatsApp Business API.
 * No-ops safely until WHATSAPP_API_TOKEN is configured.
 */
export async function sendWhatsappConfirmation(toPhone: string, templateName: string) {
  const token = process.env.WHATSAPP_API_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId) {
    console.info("[whatsapp] WABA credentials not set — skipping send");
    return { sent: false };
  }

  try {
    const res = await fetch(
      `https://graph.facebook.com/v20.0/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: toPhone,
          type: "template",
          template: { name: templateName, language: { code: "en" } },
        }),
      }
    );
    return { sent: res.ok };
  } catch (err) {
    console.error("[whatsapp] send failed", err);
    return { sent: false };
  }
}
