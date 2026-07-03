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

| Field | Description |
|---|---|
| First Name | Prospect first name |
| Last Name | Prospect last name |
| Email | Prospect's email address |
| Summary | Prospect's profile summary/bio |
| Job Title | Current job title |
| Job Description | Description of the prospect's current role |
| Job Started On | Month/year the prospect started their current job |
| LinkedIn URL | Prospect's direct LinkedIn profile URL |
| Location | Prospect location |
| Company LinkedIn ID | Numeric LinkedIn ID of the company |
| Company LinkedIn URL | Company LinkedIn page URL |
| Company | Name of the company |
| Company Website | Company website URL |
| Company Description | Company about/description section |
| Company Specialities | Company's listed specialities |
| Company Employees | Total number of employees at the company |
| Company Industry | Industry of the company |
| Company Founded Year | Year the company was founded |
| Company Location | Company location |
| Premium | Indicates if the member has LinkedIn Premium |
| Profile Picture URL | URL of the prospect's LinkedIn profile picture |
| Member URN | LinkedIn's unique URN identifier for the member |
| Public Identifier | Prospect's public LinkedIn profile slug |
| Recently Hired | Indicates if the prospect was recently hired (if available) |

---

## 📊 Sample Output

```json
{
    "First Name": "Harshit",
    "Last Name": "Vijayvargiya",
    "Email": "harshit.vijayvargiya@toneop.com",
    "Summary": "Looking for a job as Backend Developer",
    "Job Title": "React Native Developer",
    "Job Description": "Expert in designing, developing, and deploying end-to-end solutions for mobile and web applications using React and React Native. Experienced in team handling and management, ensuring seamless project execution and delivery.",
    "Job Started On": "1/2023",
    "LinkedIn URL": "https://www.linkedin.com/in/harshit-vijayvargiya-b78087161",
    "Location": "Pune District, Maharashtra, India",
    "Company LinkedIn ID": "75010426",
    "Company LinkedIn URL": "http://www.linkedin.com/company/bansal-tech-professionals",
    "Company": "Bansal Tech Professionals",
    "Company Website": "http://www.bansaltechprofessionals.com",
    "Company Description": "Bansal Tech professionals private limited is a next-generation global technology company that helps enterprises reimagine their businesses for the digital age...",
    "Company Specialities": "application developing, software developing, and UI/ UX designing",
    "Company Employees": "43",
    "Company Industry": "IT Services and IT Consulting",
    "Company Founded Year": "",
    "Company Location": "Bhopal, Madhya Pradesh, India",
    "Premium": "FALSE",
    "Profile Picture URL": "https://media.licdn.com/dms/image/v2/C4E03AQEgyH-Tv2csPQ/profile-displayphoto-shrink_100_100/profile-displayphoto-shrink_100_100/0/1523189163779?e=1784764800&v=beta&t=0PpRZxPcBSiacqgxD44lYq9gH0oqLeUMk36UBTmN4qo",
    "Member URN": "urn:li:member:648138188",
    "Public Identifier": "harshit-vijayvargiya-b78087161",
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
