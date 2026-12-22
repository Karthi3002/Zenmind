/**
 * Google Apps Script Web App for Zenmind Technologies Contact Form
 *
 * Setup steps (logged in as zenmindtech@gmail.com):
 * 1. Open https://script.google.com and create a New Project.
 * 2. Paste this entire file into Code.gs and save.
 * 3. Click Deploy -> New deployment -> Select type: Web app.
 * 4. Set "Execute as": Me (zenmindtech@gmail.com).
 * 5. Set "Who has access": Anyone.
 * 6. Click Deploy, authorize permissions, and copy the Web App URL.
 * 7. Set VITE_CONTACT_SCRIPT_URL=<your_web_app_url> in .env (or your hosting environment variables)
 *    and rebuild/redeploy the site.
 */

var RECIPIENT_EMAIL = 'zenmindtech@gmail.com';
var COMPANY_NAME = 'Zenmind Technologies';
var DEFAULT_SUBJECT = 'Project Enquiry – Zenmind Technologies';

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  return jsonResponse({ ok: true, service: 'Zenmind Contact Form' });
}

function doPost(e) {
  try {
    var data = {};
    if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    var name = String(data.name || '').trim();
    var email = String(data.email || '').trim();
    var phone = String(data.phone || '').trim() || 'Not provided';
    var service = String(data.service || '').trim();
    var details = String(data.details || '').trim();

    if (!name || !email || !service || !details) {
      return jsonResponse({ ok: false, error: 'Missing required fields' });
    }

    // 1. Send enquiry notification to Zenmind Technologies
    var adminText = [
      'New project enquiry received from the website:',
      '',
      'Name: ' + name,
      'Email: ' + email,
      'Phone: ' + phone,
      'Service interested in: ' + service,
      '',
      'Project details:',
      details,
    ].join('\n');

    var adminHtml =
      '<div style="font-family:Arial,sans-serif;max-width:600px;color:#142736;line-height:1.6;">' +
      '<h2 style="margin:0 0 16px;color:#087899;">New Project Enquiry</h2>' +
      '<table style="width:100%;border-collapse:collapse;margin-bottom:16px;">' +
      '<tr><td style="padding:8px 0;border-bottom:1px solid #d9e5ed;font-weight:600;width:160px;">Name</td><td style="padding:8px 0;border-bottom:1px solid #d9e5ed;">' + escapeHtml(name) + '</td></tr>' +
      '<tr><td style="padding:8px 0;border-bottom:1px solid #d9e5ed;font-weight:600;">Email</td><td style="padding:8px 0;border-bottom:1px solid #d9e5ed;"><a href="mailto:' + escapeHtml(email) + '">' + escapeHtml(email) + '</a></td></tr>' +
      '<tr><td style="padding:8px 0;border-bottom:1px solid #d9e5ed;font-weight:600;">Phone</td><td style="padding:8px 0;border-bottom:1px solid #d9e5ed;">' + escapeHtml(phone) + '</td></tr>' +
      '<tr><td style="padding:8px 0;border-bottom:1px solid #d9e5ed;font-weight:600;">Service</td><td style="padding:8px 0;border-bottom:1px solid #d9e5ed;">' + escapeHtml(service) + '</td></tr>' +
      '</table>' +
      '<p style="margin:0 0 6px;font-weight:600;">Project details:</p>' +
      '<p style="margin:0;white-space:pre-wrap;background:#f6f9fc;padding:12px;border:1px solid #d9e5ed;border-radius:4px;">' + escapeHtml(details) + '</p>' +
      '</div>';

    MailApp.sendEmail({
      to: RECIPIENT_EMAIL,
      replyTo: email,
      name: COMPANY_NAME + ' Website',
      subject: DEFAULT_SUBJECT + ' (' + service + ')',
      body: adminText,
      htmlBody: adminHtml,
    });

    // 2. Send thank-you auto-reply to the user
    var userText = [
      'Hi ' + name + ',',
      '',
      'Thank you for reaching out to Zenmind Technologies!',
      'We have received your enquiry regarding "' + service + '" and our team will get back to you within one business day.',
      '',
      'Here is a copy of what you shared:',
      'Service: ' + service,
      'Phone: ' + phone,
      'Project details:',
      details,
      '',
      'Warm regards,',
      'Zenmind Technologies',
      'Coimbatore, Tamil Nadu, India',
      'zenmindtech@gmail.com',
    ].join('\n');

    var userHtml =
      '<div style="font-family:Arial,sans-serif;max-width:600px;color:#142736;line-height:1.6;">' +
      '<h2 style="margin:0 0 12px;color:#087899;">Thank you for contacting Zenmind Technologies</h2>' +
      '<p>Hi ' + escapeHtml(name) + ',</p>' +
      '<p>Thank you for reaching out! We have received your enquiry regarding <strong>' + escapeHtml(service) + '</strong> and our team will get back to you within <strong>one business day</strong>.</p>' +
      '<div style="background:#f6f9fc;padding:14px;border:1px solid #d9e5ed;border-radius:4px;margin:16px 0;">' +
      '<p style="margin:0 0 8px;font-weight:600;">Summary of your enquiry:</p>' +
      '<p style="margin:0 0 4px;"><strong>Service:</strong> ' + escapeHtml(service) + '</p>' +
      '<p style="margin:0 0 8px;"><strong>Phone:</strong> ' + escapeHtml(phone) + '</p>' +
      '<p style="margin:0;white-space:pre-wrap;">' + escapeHtml(details) + '</p>' +
      '</div>' +
      '<p style="margin:16px 0 0;color:#677985;font-size:13px;">Warm regards,<br /><strong>Zenmind Technologies</strong><br />Coimbatore, Tamil Nadu, India<br />zenmindtech@gmail.com</p>' +
      '</div>';

    MailApp.sendEmail({
      to: email,
      replyTo: RECIPIENT_EMAIL,
      name: COMPANY_NAME,
      subject: 'Thank you for contacting Zenmind Technologies',
      body: userText,
      htmlBody: userHtml,
    });

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}
