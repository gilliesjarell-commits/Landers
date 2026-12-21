---
description: Calculate a private campaign performance report from the owner's actual exported Command Center data
argument-hint: <campaign-slug or all> [from YYYY-MM-DD] [to YYYY-MM-DD]
disable-model-invocation: true
---

Prepare a private report for $ARGUMENTS. Read _organic/README.md. Use actual owner-provided data; never fabricate metrics, infer conversions from views, or assume missing metrics are zero.

1. Ask for the Command Center workspace JSON (Export in the top bar) or an explicitly identified local JSON file. Confirm the campaign slug, reporting window (Eastern Time dashboard dates), currency (USD for Command Center), and that records are non-overlapping daily/campaign entries, not cumulative duplicate snapshots. Do not read unrelated private files or expose the JSON's affiliate URLs or notes. If only a tracker/network CSV is available, ask the owner to export the workspace JSON or enter verified rows in Command Center Analytics; do not silently convert missing measurements into zeros.
2. Run the offline helper using the user-authorized JSON path (quote paths and use the real slug/date):
   node _tools/campaign-report.mjs "<workspace-export.json>" --campaign <slug> --from YYYY-MM-DD --to YYYY-MM-DD
   For all campaigns use --all instead of --campaign. Omit date flags for the full recorded period. This helper reads only the file, validates records, and prints an aggregate report. No external service or paid request is needed.
3. Explain what the data shows: recorded views, clicks, approved conversions, spend, gross revenue, net after recorded spend, click rate (clicks/views), click-to-conversion rate, EPC (revenue/clicks), CPA (spend/conversions), and ROI (net after spend/spend). Undefined ratios must be shown as unavailable, not zero. Distinguish gross revenue, recorded spend and net after recorded spend from true business profit (other costs and refunds may be missing). If no data matches, say no recorded data, not a zero-performance finding.
4. Compare only comparable periods and traffic sources; do not claim one creative or angle won unless those dimensions are actually measured. Highlight sample size, incomplete attribution, pending conversions, refunds and unknown costs. Recommend a diagnostic or next test when warranted, not an automatic paid budget change; no universal kill/scale thresholds or earnings promise.
5. Return the report with source file basename, campaign/date scope, recorded row count, assumptions, totals/ratios, limitations, and a short action list. Save a uniquely named private report in .organic-local/reports/ only if requested; otherwise report in chat. Never commit data, push a report, change settings or launch ads.

If no data is supplied, respond with the steps for exporting or logging it. No fabricated sample results.
