import LocalVisitSection from "@components/LocalVisitSection";
import Footer from "@components/footer";

/**
 * Sitewide Google Business Profile support for every route:
 * visit chrome (phone, hours, map, Call/Directions/Reviews/Profile) + footer NAP.
 * Mount once from the root layout so pages cannot omit the share profile.
 */
export default function GbpSiteChrome() {
  return (
    <>
      <LocalVisitSection heading="Find Dr. Jan Duffy on Google Business Profile" />
      <Footer />
    </>
  );
}
