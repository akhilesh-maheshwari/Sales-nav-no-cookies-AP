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
    "First Name": "Naveen",
    "Last Name": "Rawat",
    "Email": "",
    "Summary": "* For queries, collaborations or anything, reach out to \"naveenrawat1133@gmail.com\" * since I've hit the 30k limit for connections so I won't be able to accept more connections :/\n\nI write on LinkedIn because I strongly believe that life isn't just work.\n\nIt's meant to be lived, enjoyed, explored.\n\nEach of my post is in that direction and it's my goal to elevate people's mind to see the bigger picture and live a better life.\n\nFollow and you won't be disappointed!\n\nExtremely high value posts and the brands that I collaborate with are the ones that I strongly believe in and trust. So, no unnecessary spamming or advertisements guaranteed :)\n\nHave a good day!\n\n*All views, opinions, suggestions are my own and don't reflect any of my employer*",
    "Job Title": "Software Engineer",
    "Job Description": "I think I am starting to love C++. \n\nCurrent:  Feeds Infrastructure (for Google Shopping Ads)\n\nPrevious: Fitbit Platforms and Devices",
    "Job Started On": "10/2022",
    "LinkedIn URL": "https://www.linkedin.com/in/naveen-rawat-100",
    "Location": "Zurich, Zurich, Switzerland",
    "Company LinkedIn ID": "1441",
    "Company LinkedIn URL": "https://www.linkedin.com/company/google",
    "Company": "Google",
    "Company Website": "https://goo.gle/3DLEokh",
    "Company Description": "A problem isn't truly solved until it's solved for all. Googlers build products that help create opportunities for everyone, whether down the street or across the globe. Bring your insight, imagination and a healthy disregard for the impossible. Bring everything that makes you unique. Together, we can build for everyone. Check out our career opportunities at goo.gle/3DLEokh",
    "Company Specialities": "search, ads, mobile, android, online video, apps, machine learning, virtual reality, cloud, hardware, artificial intelligence, youtube, and software",
    "Company Employees": "313828",
    "Company Industry": "Software Development",
    "Company Founded Year": "",
    "Company Location": "Mountain View, California, United States",
    "Premium": "FALSE",
    "Profile Picture URL": "https://media.licdn.com/dms/image/v2/D4D03AQGB44zd7uZlYw/profile-displayphoto-shrink_100_100/profile-displayphoto-shrink_100_100/0/1695908009708?e=1784764800&v=beta&t=rUwWraFXucuIVwtRBRifItuSLoTKJeLXyxxHDURUFLQ",
    "Member URN": "urn:li:member:845693009",
    "Public Identifier": "naveen-rawat-100",
    "Recently Hired": ""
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
