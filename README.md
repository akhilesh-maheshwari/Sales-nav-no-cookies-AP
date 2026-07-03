# 🧭 Sales Navigator Scraper (No Cookies)

Extract complete lead lists from any LinkedIn Sales Navigator search URL, including full company-level and person-level data. Simply submit your Sales Navigator search URL and get a clean, structured export. Designed for lead generation, outbound prospecting, and sales intelligence workflows.

**No login cookies required.**

---

## ⚙️ Scraping Options

Choose from three modes when running the actor:

| Option | What You Get |
|---|---|
| **Export** | Full company + person data from your Sales Navigator search |
| **Export + Email** ⭐ | Everything in Export, plus verified email addresses |
| **Export + Waterfall Enrichment** ⭐ | Everything in Export, plus emails enriched through multiple data providers (waterfall) for the highest possible match rate |

---

## 📌 Data Fields Included

Fields marked with ⭐ are add-ons, included only in the **Export + Email** and **Export + Waterfall Enrichment** options.

| Field | Description |
|---|---|
| Search Query | The Sales Navigator search query submitted |
| Company Name | Name of the company |
| Company Industry | Industry of the company |
| Company Location | Company location |
| Company HQ Location | Company headquarters location |
| Company Founded Year | Year the company was founded |
| Company Description | Company about/description section |
| Company Employee Count | Total number of employees |
| Company Employee Count Range | Employee count range (e.g., 51–200) |
| Company Website | Company website URL |
| Company Domain | Company domain name |
| Company Sales Nav. URL | Company Sales Navigator URL |
| Company Converted LinkedIn URL | Company LinkedIn URL converted from Sales Navigator |
| Company Actual LinkedIn URL | Direct company LinkedIn page URL |
| Person Sales Navigator URL | Prospect's Sales Navigator profile URL |
| Person Actual LinkedIn URL | Prospect's direct LinkedIn profile URL |
| Unique Profile ID | Unique identifier for the profile |
| Full Name | Prospect full name |
| Person First Name | Prospect first name |
| Person Last Name | Prospect last name |
| Person Headline | Profile headline |
| Person About | About section description |
| Person Title | Current job title |
| Person Email Id ⭐ | Verified email address (Export + Email / Waterfall Enrichment only) |
| Person Location | Prospect location |
| Started On | Start date at current position |
| Tenure At Company[years] | Total tenure at the company in years |
| Tenure At Position[years] | Total tenure at the current position in years |
| Premium Account | Indicates if the member has LinkedIn Premium |
| Open Profile? | Can receive messages without connection |

---

## 📊 Sample Output

```json
{
    "Search Query": "https://www.linkedin.com/sales/search/people?query=...",
    "Company Name": "Kainaat Studios",
    "Company Industry": "Media Production",
    "Company Location": "Amherst, Massachusetts, United States",
    "Company HQ Location": "Amherst, Massachusetts, United States",
    "Company Founded Year": "2005",
    "Company Description": "Kainaat Studios creates topical science content...",
    "Company Employee Count": "12",
    "Company Employee Count Range": "11-50",
    "Company Website": "https://www.kainaatstudios.com",
    "Company Domain": "kainaatstudios.com",
    "Company Sales Nav. URL": "https://www.linkedin.com/sales/company/779****24",
    "Company Converted LinkedIn URL": "https://www.linkedin.com/company/779****24",
    "Company Actual LinkedIn URL": "https://www.linkedin.com/company/kainaat-studios",
    "Person Sales Navigator URL": "https://www.linkedin.com/sales/lead/ACoAAC5u7Aw*****",
    "Person Actual LinkedIn URL": "https://www.linkedin.com/in/salman-h****d-638****98",
    "Unique Profile ID": "ACoAAC5u7Aw*****z1lWSxgaqWCG1uV3cRARQ",
    "Full Name": "Salman H****d",
    "Person First Name": "Salman",
    "Person Last Name": "H****d",
    "Person Headline": "Founder/CEO of Kainaat Studios, and Professor of Integrated Science & Humanities",
    "Person About": "Salman H****d is the founder and CEO of the non-profit Kainaat Studios...",
    "Person Title": "Founder/CEO",
    "Person Email Id": "sal***@kainaatstudios.com",
    "Person Location": "Amherst, Massachusetts, United States",
    "Started On": "7/1/2005",
    "Tenure At Company[years]": "21",
    "Tenure At Position[years]": "21",
    "Premium Account": "FALSE",
    "Open Profile?": "FALSE"
}
```

---

## 💰 Pricing

Sales Navigator Scraper is available on a **pay-per-result** basis:

- **Export**: $3.00 per 1,000 leads
- **Export + Email**: $5.00 per 1,000 leads
- **Export + Waterfall Enrichment**: $25.00 per 1,000 leads

---

## 📦 Estimated Delivery Time

| Volume | Delivery Time |
|---|---|
| Up to 10k leads | within 3 hours |
| 10k – 50k leads | 3–6 hours |
| 50k+ leads | 6–12 hours |

---

## 📁 How to Use

1. Create a free Apify account
2. Provide your Sales Navigator search URL as input
3. Select your scraping option (Export / Export + Email / Export + Waterfall Enrichment)
4. Run the actor
5. Download structured JSON, CSV, or Excel output
