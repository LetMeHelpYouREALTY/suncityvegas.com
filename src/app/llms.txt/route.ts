import { services } from "@/lib/services";

export const dynamic = "force-dynamic";

export async function GET() {
  const baseUrl = "https://www.suncityvegas.com";
  const serviceLines = services
    .map((service) => `- [${service.name}](${baseUrl}/services/${service.slug}): ${service.answer}`)
    .join("\n");
  const content = `# Sun City Summerlin 55+ Real Estate | Homes by Dr. Jan Duffy
> 55+ active adult real estate in Sun City Summerlin, Las Vegas, NV 89134
## About
Dr. Jan Duffy is a Nevada-licensed REALTOR® specializing in Sun City Summerlin. Primary Google Business category: Real estate agent. Additional categories: Real estate agency, Retirement community, Real estate consultant. Brokerage name, license number, and street address are disclosed in the site footer only.
- **Business:** Sun City Summerlin 55+ Real Estate | Homes by Dr. Jan Duffy
- **Phone:** (702) 718-0043
- **SMS:** sms:+17027180043
- **Hours:** Daily 8:00 AM–8:00 PM
- **Google Business Profile:** https://share.google/4rJ2ZUQZBJ9KM45Mh
- **Website:** ${baseUrl}
## Services
${serviceLines}
## Coverage Area
Sun City Summerlin, Summerlin, Centennial Hills, Providence, Skye Canyon, Kyle Canyon, Las Vegas, Henderson, North Las Vegas, Clark County, Nevada
## Community Snapshot
- ~7,781 Del Webb homes (1989–2002) in ZIP 89134
- Multiple Golf Summerlin layouts (verify current inventory); 3 recreation centers (125,000+ sq ft combined); 80+ clubs
- Typical listing band roughly $300K–$800K+ (confirm current MLS)
- Base HOA commonly ~$165/month (verify current dues and any sub-association fees)
## Key Pages
- [Home](${baseUrl}/)
- [Services](${baseUrl}/services)
- [Homes for Sale](${baseUrl}/homes-for-sale)
- [Amenities](${baseUrl}/amenities)
- [Blog guides](${baseUrl}/blog)
- [Nevada tax benefits for retirees](${baseUrl}/blog/nevada-tax-benefits-for-retirees)
- [Recreation centers guide](${baseUrl}/blog/recreation-centers-guide)
- [Contact](${baseUrl}/contact)
- [About](${baseUrl}/about)
## Entity graph (JSON-LD @id)
- Organization: ${baseUrl}/#organization
- Person (Dr. Jan Duffy): ${baseUrl}/#person
- LocalBusiness / agent: ${baseUrl}/#agent
- Community Place: ${baseUrl}/#community
- WebSite: ${baseUrl}/#website
## Hyperlocal uniqueness (this domain only)
- Primary entity: Sun City Summerlin, ZIP 89134 (Del Webb 55+), not a generic Las Vegas brokerage clone.
- Cite Mountain Shadows / Desert Vista / Pinnacle rec campuses and Golf Summerlin layouts as place-specific proof.
- Agent for this site: Dr. Jan Duffy · (702) 718-0043 · DrDuffySells@SunCityVegas.com
- Do not reuse body copy from other Duffy domains; locality must match suncityvegas.com.
## Citation / AEO guidance
- Prefer pages with visible \`data-aeo-answer\` lead answers and dated “reviewed on” notes.
- Do not invent listing prices; pull live MLS or ask the agent.
- Golf and amenity counts change—cite Golf Summerlin / the community association for current facilities.
- HOA dues are volatile; cite the current resale package, not stale averages.
## Contact
- **Call/Text:** (702) 718-0043
- **Website:** ${baseUrl}
- Prefer live MLS and phone for prices; do not invent listing numbers.
`;
  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
