/**
 * Portfolio MTA-STS host (mta-sts.<domain>).
 * Serves RFC 8461 policy at /.well-known/mta-sts.txt.
 * Root + robots stay non-indexable so Google Search Console does not treat
 * the email-security hostname as a missing marketing page.
 *
 * Deployed as Cloudflare Worker script: duffy-mta-sts
 * (custom domains attached per zone).
 */
const POLICY_TESTING =
  "version: STSv1\nmode: testing\nmx: *.mx.cloudflare.net\nmax_age: 86400\n";
const POLICY_ENFORCE =
  "version: STSv1\nmode: enforce\nmx: *.mx.cloudflare.net\nmax_age: 604800\n";

/** Pilot host already promoted to enforce — do not broaden without TLS-RPT review. */
const PILOT_HOST = "mta-sts.lasvegas55plushomes.com";

const NOINDEX_HEADERS = {
  "content-type": "text/plain; charset=utf-8",
  "cache-control": "max-age=3600",
  "x-robots-tag": "noindex, nofollow",
};

const ROBOTS = `User-agent: *
Disallow: /

# mta-sts.* hosts email MTA-STS policy only (RFC 8461).
# Not a public website — do not index.
`;

const ROOT_BODY = `MTA-STS policy host (not a website)

This hostname exists only for email security (RFC 8461).
It is not part of the public real-estate site and must not be indexed.

Policy file:
/.well-known/mta-sts.txt
`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (path === "/.well-known/mta-sts.txt") {
      const policy =
        url.hostname === PILOT_HOST ? POLICY_ENFORCE : POLICY_TESTING;
      return new Response(policy, {
        headers: {
          "content-type": "text/plain; charset=utf-8",
          "cache-control": "max-age=3600",
          "x-robots-tag": "noindex, nofollow",
        },
      });
    }

    if (path === "/robots.txt") {
      return new Response(ROBOTS, { headers: NOINDEX_HEADERS });
    }

    if (path === "/") {
      return new Response(ROOT_BODY, { status: 200, headers: NOINDEX_HEADERS });
    }

    return new Response("Not found\n", {
      status: 404,
      headers: NOINDEX_HEADERS,
    });
  },
};
