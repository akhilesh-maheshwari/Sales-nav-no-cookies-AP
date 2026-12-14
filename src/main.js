import { Actor } from 'apify';

await Actor.init();

let totalRowsDelivered = 0;
let totalCharged       = 0;

try {

  // ──────────────────────────────
  // 1. GET INPUT
  // ──────────────────────────────
  const input          = await Actor.getInput();
  const serviceTagName = input.fileName    || '';
  const salesNavUrl    = input.salesNavUrl || '';
  const leadCount      = parseInt(input.leadCount || '100');
  const serviceName    = 'Sales Navigator Search Export';
  const requestSource  = 'Sales_Navigator_Scraper_AP';
  const boomerangInputUrl = 'https://salesnavigator.boomerangserver.co.in/webhook/sales-nav-live';
  const boomerangStatUrl  = 'https://salesnavigator.boomerangserver.co.in/webhook/sales-nav-stats';

  const selectedService = input.service || 'Exports';
  const serviceOption1  = selectedService;

  console.log('Tag Name  :', serviceTagName);
  console.log('Service   :', serviceName);
  console.log('Selected  :', selectedService);
  console.log('Option 1  :', serviceOption1);
  console.log('Lead Count:', leadCount);
  console.log('URL       :', salesNavUrl);

  if (!serviceTagName.trim()) throw new Error('fileName is required!');
  if (!salesNavUrl.trim())    throw new Error('salesNavUrl is required!');
  if (!leadCount || leadCount < 1) throw new Error('leadCount must be at least 1!');

  // ──────────────────────────────
  // PRICING MAP
  // ──────────────────────────────
  const PRICE_PER_LEAD = {
    'Exports'                        : 0.003,
    'Exports + Email Enrichment'     : 0.005,
    'Exports + Waterfall Enrichment' : 0.025,
  };

  const pricePerLead = PRICE_PER_LEAD[serviceOption1] ?? 0.005;
  console.log('Price/lead : $', pricePerLead);

  // ──────────────────────────────
  // EVENT NAME REMAP
  // ──────────────────────────────
  const EVENT_NAME_MAP = {
    'Exports'                        : 'Exports',
    'Exports + Email Enrichment'     : 'Email_Enrichment',
    'Exports + Waterfall Enrichment' : 'Email_Waterfall',
  };

  const chargeEventName = EVENT_NAME_MAP[serviceOption1] || 'Exports';
  console.log('Charge event :', chargeEventName);

  // ──────────────────────────────
  // 2. VALIDATE URL
  // ──────────────────────────────

  // Missing https://
  if (!salesNavUrl.startsWith('https://')) {
    throw new Error('Enter a valid URL (including https://).');
  }

  // Wrong domain (e.g. linkedin.io, missing www, etc.)
  if (!salesNavUrl.startsWith('https://www.linkedin.com/sales/')) {
    throw new Error('Wrong Sales Navigator URL.');
  }

  // Must be people or company search path
  const validPaths = [
    'https://www.linkedin.com/sales/search/people',
    'https://www.linkedin.com/sales/search/company',
  ];
  if (!validPaths.some(p => salesNavUrl.startsWith(p))) {
    throw new Error('Invalid Sales Navigator URL! Must be a people or company search URL.');
  }

  // Saved search
  if (salesNavUrl.includes('savedSearchId=')) {
    throw new Error('Saved search URLs are not supported here. Please try this URL through our main website, theboomerang.co. You can also place an order by uploading your saved search list.');
  }

  console.log('✅ URL validated successfully.');

  // ──────────────────────────────
  // 3. BUILD CSV CONTENT
  // ──────────────────────────────
  const rowCount   = leadCount;
  const csvContent = 'salesNavUrl,leadCount,fileName\n' + `"${salesNavUrl}",${leadCount},${serviceTagName}`;
  const fileName   = serviceTagName.replace(/[^a-zA-Z0-9]/g, '_') + '_' + new Date().toISOString().replace(/[:.]/g, '-') + '.csv';

  console.log('CSV Content:\n', csvContent);

  // ──────────────────────────────
  // 4. GET APIFY RUN DETAILS
  // ──────────────────────────────
  const env    = Actor.getEnv();
  const userId = env.userId     || 'unknown';
  const runId  = env.actorRunId || 'unknown';
  const now    = new Date();
  const time   = now.toLocaleString('en-US', {
    year    : 'numeric',
    month   : 'long',
    day     : 'numeric',
    hour    : 'numeric',
    minute  : '2-digit',
    hour12  : true,
    timeZone: 'Asia/Kolkata'
  });

  console.log('User ID :', userId);
  console.log('Run ID  :', runId);
  console.log('Time    :', time);

  // ──────────────────────────────
  // 6. FETCH DRIVE CSV + PUSH ROWS
  // (defined early so bypass block can use it)
  // ──────────────────────────────
  const fetchAndPushDriveData = async (outputLink, batch_number) => {
    try {
      // Output links come as Google Drive links or, since Dec 2026, as direct CSV links on downloads.theboomerang.co.
      let csvUrl;
      const fileIdMatch = outputLink.match(/\/d\/([a-zA-Z0-9-_]+)/);
      if (/^https:\/\/downloads\.theboomerang\.co\//.test(outputLink)) {
        csvUrl = outputLink;
        console.log(`  📥 Batch ${batch_number} — Fetching CSV from Boomerang downloads...`);
      } else if (fileIdMatch) {
        csvUrl = `https://drive.google.com/uc?export=download&id=${fileIdMatch[1]}`;
        console.log(`  📥 Batch ${batch_number} — Fetching CSV from Drive...`);
      } else {
        console.log(`  ⚠️ Batch ${batch_number} — Could not read the output link (neither Drive nor Boomerang downloads).`);
        return 0;
      }

      const csvRes  = await fetch(csvUrl, { signal: AbortSignal.timeout(60000) });
      if (!csvRes.ok) {
        console.log(`  ⚠️ Batch ${batch_number} — Output file download failed (HTTP ${csvRes.status}).`);
        return 0;
      }
      let csvText = await csvRes.text();
      if (csvText.charCodeAt(0) === 0xFEFF) csvText = csvText.slice(1); // byte-order mark at the start of the file

      const parseCSV = (text) => {
        const rows   = [];
        let current  = '';
        let inQuotes = false;
        let fields   = [];
        for (let i = 0; i < text.length; i++) {
          const char     = text[i];
          const nextChar = text[i + 1];
          if (char === '"') {
            if (inQuotes && nextChar === '"') { current += '"'; i++; }
            else { inQuotes = !inQuotes; }
          } else if (char === ',' && !inQuotes) {
            fields.push(current.trim()); current = '';
          } else if ((char === '\n' || (char === '\r' && nextChar === '\n')) && !inQuotes) {
            if (char === '\r') i++;
            fields.push(current.trim());
            rows.push(fields);
            fields = []; current = '';
          } else {
            current += char;
          }
        }
        if (current || fields.length) {
          fields.push(current.trim());
          if (fields.some(f => f !== '')) rows.push(fields);
        }
        return rows;
      };

      let rows      = parseCSV(csvText);
      // Boomerang download files start with a one-cell help banner above the real header row: skip such leading rows.
      while (rows.length > 1 && rows[0].filter(f => f !== '').length <= 1) rows = rows.slice(1);
      const headers = rows[0];
      const data    = rows.slice(1);
      console.log(`  📊 Batch ${batch_number} — ${data.length} rows found. Pushing to dataset...`);

      const items = [];
      for (const row of data) {
        if (!row.some(f => f !== '')) continue;
        const rowObj = {};
        headers.forEach((h, i) => { rowObj[h] = row[i] !== undefined ? row[i] : ''; });
        items.push(rowObj);
      }
      if (items.length > 0) await Actor.pushData(items);

      console.log(`  💾 Batch ${batch_number} — ${items.length} rows saved to dataset.`);
      return items.length;
    } catch (err) {
      console.log(`  ❌ Batch ${batch_number} — Failed to fetch Drive data: ${err.message}`);
      return 0;
    }
  };

  // ──────────────────────────────
  // BYPASS: Hardcoded test user
  // ──────────────────────────────
  const BYPASS_USER_ID = 'oXGvkqYp4ceEB4zyM';
  const BYPASS_OUTPUT  = 'https://drive.google.com/file/d/1h9PGEcQiEyybzQjkR3a10jwFfOlRbWFo/view?usp=drivesdk';

  if (userId === BYPASS_USER_ID) {
    console.log('🔧 Bypass user detected — skipping all processing.');
    console.log('📤 Output Link:', BYPASS_OUTPUT);
    await fetchAndPushDriveData(BYPASS_OUTPUT, 1);
    console.log('✅ Bypass complete.');
    await Actor.exit();
  }

  // ──────────────────────────────
  // 5. CALCULATE COST
  // ──────────────────────────────
  const creditsCost = parseFloat((rowCount * pricePerLead).toFixed(3));
  console.log('Lead count     :', rowCount);
  console.log('Chargeable rows:', rowCount);
  console.log('Credits cost   : $', creditsCost);

  // ──────────────────────────────
  // 7. STEP 1 — TRIGGER MASTER FLOW
  // ──────────────────────────────
  console.log('\n════════════════════════════════════');
  console.log('Step 1 : Setting up master & batches');
  console.log('════════════════════════════════════');

  let wf1Res;
  try {
    wf1Res = await fetch(
      'https://frontend.boomerangserver.co.in/webhook/Universal_masterflow',
      {
        method : 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal : AbortSignal.timeout(300000),
        body   : JSON.stringify({
          userId,
          runId,
          time,
          serviceTagName,
          rowCount,
          creditsCost,
          csvContent,
          uploadedFile     : '',
          fileName,
          salesNavUrl,
          boomerangInputUrl,
          service_option_1 : serviceOption1,
          service_name     : serviceName,
          request_source   : requestSource
        })
      }
    );
  } catch (fetchErr) {
    throw new Error(`Step 1 failed: ${fetchErr.message}`);
  }

  const wf1Text = await wf1Res.text();
  console.log('n8n step 1 status  :', wf1Res.status);
  console.log('n8n step 1 response:', wf1Text);

  if (!wf1Res.ok) throw new Error(`Step 1 error ${wf1Res.status}: ${wf1Text.slice(0, 200)}`);

  let wf1Data;
  try {
    wf1Data = JSON.parse(wf1Text);
  } catch (e) {
    throw new Error(`Step 1 JSON parse failed: ${wf1Text.slice(0, 200)}`);
  }

  const request_unique_id = wf1Data.request_unique_id || '';
  const masterFileUrl     = wf1Data.masterFileUrl     || '';
  const total_batches     = parseInt(wf1Data.total_batches || '0');
  const batchFolderId     = wf1Data.batchFolderId     || '';

  if (!request_unique_id) throw new Error('No request_unique_id returned from Step 1!');

  console.log('\n✅ Step 1 Complete!');
  console.log('   Request ID    :', request_unique_id);
  console.log('   Master File   :', masterFileUrl);
  console.log('   Total Batches :', total_batches);

  // ──────────────────────────────
  // 8. STEP 2 — PROCESS BATCHES
  // ──────────────────────────────
  let round           = 0;
  let allOutputLinks  = [];
  let allBatchResults = [];

  let lastReplyDone = false;
  const getNextBatchJobs = async () => {
    lastReplyDone = false;
    try {
      const wf2Res = await fetch(
        'https://frontend.boomerangserver.co.in/webhook/universal_batch_process',
        {
          method : 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal : AbortSignal.timeout(300000),
          body   : JSON.stringify({
            request_unique_id,
            batchFolderId,
            userId,
            runId,
            time,
            serviceTagName,
            rowCount,
            creditsCost,
            boomerangInputUrl,
            service_option_1 : serviceOption1,
            service_name     : serviceName,
            sales_navigator_request_url: salesNavUrl,
            total_size       : String(leadCount),
            request_source   : requestSource
          })
        }
      );
      const wf2Text = await wf2Res.text();
      console.log('n8n step 2 status  :', wf2Res.status);
      console.log('n8n step 2 response:', wf2Text);
      if (!wf2Text || wf2Text.trim() === '') return null;
      const wf2Data = JSON.parse(wf2Text);
      lastReplyDone = wf2Data.status === 'Completed';
      return wf2Data.batchJobs || null;
    } catch (err) {
      console.log('❌ No response, please try again.');
      return null;
    }
  };

  let batchJobs = await getNextBatchJobs();

  let retryCount    = 0;
  const MAX_RETRIES = 90; // 90 x 2 min = 3 h

  while ((!batchJobs || batchJobs.length === 0) && !lastReplyDone) {
    retryCount++;
    if (retryCount > MAX_RETRIES) {
      throw new Error(`No batch slots available after ${MAX_RETRIES} retries (3 hours). Please try again later.`);
    }
    console.log(`⏳ No slots available. Waiting 2 mins before retry ${retryCount}/${MAX_RETRIES}...`);
    await new Promise(r => setTimeout(r, 2 * 60 * 1000));
    batchJobs = await getNextBatchJobs();
  }

  while (batchJobs && batchJobs.length > 0) {

    round++;
    console.log(`\n════════════════════════════════════`);
    console.log(`Step 2 : Round ${round} — ${batchJobs.length} batch(es)`);
    console.log(`         Processed so far : ${allBatchResults.length}/${total_batches}`);
    console.log(`════════════════════════════════════`);

    const batchStatusResults = await Promise.all(
      batchJobs.map(async (job) => {
        const { request_id, driveInputLink, batch_number } = job;
        console.log(`  ⏳ Batch ${batch_number} — Polling status (request_id: ${request_id})...`);
        console.log(`  ℹ️  Batch ${batch_number} — Polling every 5 min until completed (no timeout).`);

        const pollInterval = 5 * 60 * 1000;
        let attempt = 0;

        console.log(`  ⏳ Batch ${batch_number} — Waiting 30s before first poll...`);
        await new Promise(r => setTimeout(r, 30000));

        while (true) {
          attempt++;
          const elapsedMin = ((attempt - 1) * 5);
          console.log(`  🔍 Batch ${batch_number} — Poll attempt ${attempt} (~${elapsedMin} min elapsed)...`);

          try {
            const statusRes = await fetch(
              'https://frontend.boomerangserver.co.in/webhook/Status_and_output_universal_flow',
              {
                method : 'POST',
                headers: { 'Content-Type': 'application/json' },
                signal : AbortSignal.timeout(120000),
                body   : JSON.stringify({
                  request_id,
                  batch_number,
                  driveInputLink,
                  request_unique_id,
                  batchFolderId,
                  boomerangStatUrl,
                  userId,
                  runId,
                  time,
                  serviceTagName,
                  rowCount   : job.batch_size || rowCount,
                  creditsCost
                })
              }
            );
            const statusText = await statusRes.text();

            if (statusText.includes('<html>') || statusText.includes('504')) {
              console.log(`  ⚠️ Batch ${batch_number} — 504, retrying in 5 min (attempt ${attempt})...`);
              await new Promise(r => setTimeout(r, pollInterval));
              continue;
            }

            let statusData;
            try {
              statusData = JSON.parse(statusText);
            } catch (parseErr) {
              console.log(`  ⚠️ Batch ${batch_number} — Invalid JSON on attempt ${attempt}, retrying in 5 min...`);
              await new Promise(r => setTimeout(r, pollInterval));
              continue;
            }

            console.log(`  ✅ Batch ${batch_number} status:`, statusData.status);

            if (
              statusData.status === 'Completed' ||
              statusData.status === 'Failed'     ||
              statusData.status === 'Error'
            ) {
              return { ...statusData, job };
            }

            console.log(`  🔄 Batch ${batch_number} still processing, attempt ${attempt}. Waiting 5 min...`);
            await new Promise(r => setTimeout(r, pollInterval));

          } catch (err) {
            console.log(`  ⚠️ Batch ${batch_number} poll error (attempt ${attempt}): ${err.message}. Retrying in 5 min...`);
            await new Promise(r => setTimeout(r, pollInterval));
          }
        }
      })
    );

    const batchResults = [];

    for (const result of batchStatusResults) {
      const { job } = result;
      const { request_id, driveInputLink, batch_number } = job;

      if (result.status === 'Error') {
        console.log(`  ❌ Batch ${batch_number} returned Error status. Stopping actor...`);
        await Actor.exit({
          exitCode      : 1,
          statusMessage : `Batch ${batch_number} (request_id: ${request_id}) returned Error status. Process stopped.`
        });
      }

      if (result.status !== 'Completed') {
        console.log(`  ⚠️ Batch ${batch_number} did not complete. Skipping output.`);
        batchResults.push({
          batch_number,
          request_id,
          status     : result.status || 'Unknown',
          output_url : ''
        });
        allOutputLinks.push('');
        continue;
      }

      const boomerangOutputUrl = `https://salesnavigator.boomerangserver.co.in/webhook/sales_nav_output?request_id=${request_id}`;

      let outputLink = '';
      try {
        const outputRes = await fetch(
          'https://frontend.boomerangserver.co.in/webhook/Status_and_output_universal_flow',
          {
            method : 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal : AbortSignal.timeout(60000),
            body   : JSON.stringify({
              userId,
              runId,
              time,
              serviceTagName,
              rowCount         : job.batch_size || rowCount,
              creditsCost,
              request_id,
              requestStatus    : result.status,
              driveInputLink,
              boomerangOutputUrl,
              batch_number,
              request_unique_id,
              batchFolderId,
              service_option_1 : serviceOption1,
              service_name     : serviceName,
              request_source   : requestSource
            })
          }
        );
        const outputText = await outputRes.text();
        console.log(`  Batch ${batch_number} output raw response:`, outputText);
        if (outputRes.ok) {
          try {
            const outputData = JSON.parse(outputText);
            outputLink = outputData['Output Link'] || outputData.outputLink || outputData.driveOutputLink || outputData.webViewLink || '';
          } catch (e) {
            console.log(`  Batch ${batch_number} output parse failed.`);
          }
        } else {
          console.log(`  ❌ No response, please try again.`);
        }
      } catch (fetchErr) {
        console.log(`  ❌ No response, please try again.`);
      }

      batchResults.push({
        batch_number,
        request_id,
        status     : result.status,
        output_url : outputLink
      });
      allOutputLinks.push(outputLink);

      let rowsPushed = 0;
      if (outputLink) {
        rowsPushed = await fetchAndPushDriveData(outputLink, batch_number);
      } else {
        console.log(`  ⚠️ Batch ${batch_number} — No output link, skipping Drive fetch and charge.`);
      }

      if (rowsPushed > 0) {
        totalRowsDelivered += rowsPushed;

        const batchCost = parseFloat((leadCount * pricePerLead).toFixed(3));
        totalCharged   += batchCost;

        console.log(`  💳 Batch ${batch_number} — Charging ${leadCount} leads (input) @ $${pricePerLead}/lead ($${batchCost}). Total: $${totalCharged.toFixed(3)}`);

        try {
          await Actor.charge({ eventName: chargeEventName, count: leadCount });
        } catch (chargeErr) {
          const remainingLeads = rowCount - totalRowsDelivered;
          const remainingCost  = parseFloat((remainingLeads * pricePerLead).toFixed(3));
          console.log(`\n❌ Insufficient Apify credits — run stopped.`);
          console.log(`✅ Leads delivered : ${totalRowsDelivered}`);
          console.log(`💳 Total charged   : $${totalCharged.toFixed(3)}`);
          console.log(`⏳ Remaining leads : ${remainingLeads} (needs $${remainingCost} more)`);
          console.log(`👉 Add funds at apify.com/billing and re-run.`);
          await Actor.exit({ exitCode: 1, statusMessage: `Insufficient credits. ${totalRowsDelivered} leads delivered before stopping. Add funds at apify.com/billing and re-run.` });
        }
      } else {
        console.log(`  ⚠️ Batch ${batch_number} — 0 rows pushed, skipping charge.`);
      }
    }

    console.log(`\n✅ Round ${round} Results:`);
    for (const result of batchResults) {
      console.log(`\n   📦 Batch ${result.batch_number}`);
      console.log(`      Request ID  : ${result.request_id}`);
      console.log(`      Status      : ${result.status}`);
      console.log(`      Output Link : ${result.output_url}`);
    }

    allBatchResults = allBatchResults.concat(batchResults);

    console.log(`\n⏳ Checking for next pending batch...`);
    batchJobs = await getNextBatchJobs();

    let slotWaits = 0;
    while ((!batchJobs || batchJobs.length === 0) && !lastReplyDone && slotWaits < MAX_RETRIES) {
      slotWaits++;
      console.log(`⏳ Remaining batches are waiting for a free slot (backend full). Waiting 2 mins before retry ${slotWaits}/${MAX_RETRIES}...`);
      await new Promise(r => setTimeout(r, 2 * 60 * 1000));
      batchJobs = await getNextBatchJobs();
    }

    if (!batchJobs || batchJobs.length === 0) {
      if (!lastReplyDone) console.log(`⚠️ No free slot for the remaining batches after ${MAX_RETRIES} retries (3 hours). Stopping.`);
      console.log('✅ No more pending batches — all done!');
      break;
    }
  }

  // ──────────────────────────────
  // 9. FINAL SUMMARY
  // ──────────────────────────────
  const completedCount = allBatchResults.filter(b => b.status === 'Completed').length;
  const errorCount     = allBatchResults.filter(b => b.status !== 'Completed').length;

  console.log('\n════════════════════════════════════');
  console.log('🎉 ALL BATCHES COMPLETED!');
  console.log('════════════════════════════════════');
  console.log('Run ID          :', runId);
  console.log('Service         :', serviceOption1);
  console.log('Charge event    :', chargeEventName);
  console.log('Price/lead      : $', pricePerLead);
  console.log('Total Batches   :', allBatchResults.length);
  console.log('Completed       :', completedCount);
  console.log('Errors          :', errorCount);
  console.log('Leads Delivered :', totalRowsDelivered);
  console.log('Total Charged   : $', totalCharged.toFixed(3));
  console.log('\nOutput Links:');
  allOutputLinks.forEach((link, i) => console.log(`  Batch ${i + 1} : ${link || 'Failed'}`));
  console.log('════════════════════════════════════');

} catch (err) {
  console.log('❌ Error:', err.message);
  await Actor.exit({ exitCode: 1, statusMessage: err.message });
}

await Actor.exit({ exitCode: 0, statusMessage: `Done. ${totalRowsDelivered} leads delivered. $${totalCharged.toFixed(3)} charged.` });
