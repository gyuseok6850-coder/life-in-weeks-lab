import { PageTitle } from '../components/Layout';

const EMAIL = 'gyuseok6850@gmail.com';

const Email = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

export function About() {
  return (
    <>
      <PageTitle title="About WeekMark">
        A small, independent site that draws your life as a page of weeks, so you can see it all at once.
      </PageTitle>
      <div className="prose">
        <p>
          WeekMark turns a birthday into a grid with one dot for every week of an 80, 85 or 90 year life. From there it counts
          the things people tend to care about: weekends, summers, free time, and days left with the people they love.
        </p>
        <h2>How it’s built</h2>
        <p>
          There’s no account, no database and no server doing sums. The whole calculator runs in your browser, including the
          poster, which is drawn on your device. The <a href="/privacy">privacy page</a> covers the details.
        </p>
        <h2>How far to trust the numbers</h2>
        <p>
          The calendar math is exact, leap years included. Everything else is an estimate built on what you enter: a lifespan
          you chose, a routine that will change, and visits that may become more or less frequent. WeekMark doesn’t predict
          how long anyone will live, and it isn’t medical or financial advice.
        </p>
        <h2>Credit where it’s due</h2>
        <p>
          The idea of life as a grid of weeks was made popular by Tim Urban of Wait But Why, and the phrase “four thousand
          weeks” by Oliver Burkeman’s book of that name. WeekMark isn’t affiliated with either of them.
        </p>
        <h2>Get in touch</h2>
        <p>
          Found a mistake, or have an idea? Write to <Email />.
        </p>
      </div>
    </>
  );
}

export function Privacy() {
  return (
    <>
      <PageTitle title="Privacy">
        Your birthday, routine and family details are worked out on your device. WeekMark has no accounts and no database.
      </PageTitle>
      <div className="prose">
        <p className="text-muted">Last updated December 25, 2026</p>

        <h2>What stays in your browser</h2>
        <p>
          Everything you type or select is processed by code running in your browser, and it isn’t sent to us. The poster is
          drawn on your device too.
        </p>
        <p>Your browser keeps two small notes for the site:</p>
        <ul>
          <li>Your entries, so they carry over from page to page. They’re erased when you close the tab.</li>
          <li>Your choice of light or dark theme, if you change it. It stays until you clear your browser data.</li>
        </ul>

        <h2>What a share link contains</h2>
        <p>
          A link is only created when you press “Copy share link.” Your settings are written into the address itself, so
          anyone who has the link can read them.
        </p>
        <ul>
          <li>
            A life link holds your birth month and year, chosen lifespan, sleep and work settings, and the month of any
            milestones. It leaves out the day you were born and any milestone name you typed yourself.
          </li>
          <li>
            A “time with parents” link holds the person you picked (such as “mom”), their age and the other numbers in the
            sentence. It holds no names or birth dates.
          </li>
        </ul>
        <p>
          When someone opens a shared link, the address reaches our hosting provider as part of the normal request for the
          page, as with any website.
        </p>

        <h2>Hosting and analytics</h2>
        <p>
          The site is hosted by Vercel, which handles technical data such as IP addresses to deliver pages and keep the
          service secure. We also use Vercel Web Analytics to see how many people visit, which pages they read, which sites
          they come from, and general details such as country, browser and device type. It doesn’t use cookies.
        </p>
        <p>
          We remove everything after the “?” from page addresses before they go to analytics, so settings in a shared link
          aren’t recorded there. You can read more in{' '}
          <a href="https://vercel.com/docs/analytics/privacy-policy" rel="noopener">
            Vercel’s analytics privacy notes
          </a>
          .
        </p>

        <h2>Advertising and cookies</h2>
        <p>
          WeekMark may show ads from Google AdSense to help keep the site free. There are no ads, and no advertising cookies,
          until they’re switched on. When they are:
        </p>
        <ul>
          <li>
            Third-party vendors, including Google, use cookies to serve ads based on your earlier visits to this site or other
            websites.
          </li>
          <li>
            Google’s advertising cookies let it and its partners serve ads to you based on your visits to this site and other
            sites on the internet.
          </li>
          <li>
            Google and its partners may also collect or receive technical data, such as your IP address and browser details, to
            deliver ads, measure them and prevent fraud.
          </li>
        </ul>
        <p>
          You can turn off personalized ads in{' '}
          <a href="https://adssettings.google.com" rel="noopener">
            Google Ads Settings
          </a>
          , and opt out of some other vendors’ personalized ads at{' '}
          <a href="https://www.aboutads.info/choices" rel="noopener">
            aboutads.info
          </a>
          . You can also block or delete cookies in your browser settings. You may still see ads, but they won’t be based on
          your interests.
        </p>
        <p>
          In places where the law requires it, such as the European Economic Area, the UK and Switzerland, we’ll ask for your
          consent before advertising cookies are used. Google explains more in{' '}
          <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">
            how it uses information from sites that use its services
          </a>
          .
        </p>
        <p>We don’t give advertisers what you enter into the calculators.</p>

        <h2>Children</h2>
        <p>WeekMark isn’t aimed at children under 13, and we don’t knowingly collect information from them.</p>

        <h2>Questions</h2>
        <p>
          Write to <Email />. If this policy changes, the date at the top will change with it.
        </p>
      </div>
    </>
  );
}

export function Terms() {
  return (
    <>
      <PageTitle title="Terms of use">
        WeekMark is free to use. Its numbers are estimates to help you think and plan, not advice or predictions.
      </PageTitle>
      <div className="prose">
        <p className="text-muted">Last updated: December 2026</p>
        <p>By using WeekMark, you agree to these terms. If you don’t agree with them, please don’t use the site.</p>

        <h2>What WeekMark is</h2>
        <p>
          WeekMark is a free website that draws your life in weeks and estimates things like free time and visits left. There’s
          nothing to buy and no account to create. The calculators run in your browser, and the{' '}
          <a href="/privacy">privacy page</a> explains what that means for your data.
        </p>

        <h2>Estimates, not advice</h2>
        <p>
          Everything here is for general information and personal planning. Results depend on what you enter and on simple
          assumptions, such as the lifespan you choose. They don’t predict how long you or anyone else will live.
        </p>
        <p>
          Nothing on WeekMark is tax, legal, financial, medical or engineering advice, and it doesn’t replace a qualified
          professional who knows your situation.
        </p>
        <p>
          Before you make a decision that relies on a figure, such as life expectancy or a retirement age, check it against an
          official source like your national statistics office or pension agency.
        </p>

        <h2>Using the site fairly</h2>
        <p>
          Use WeekMark for any lawful purpose. Please don’t try to disrupt it, overload it with automated requests, or present
          its results as official figures or professional advice.
        </p>

        <h2>Content and ownership</h2>
        <p>
          The WeekMark name, design, text and code belong to WeekMark or are used with permission. The posters and share links
          you make are yours to post, print and share, and we’d appreciate it if you left the WeekMark name on the poster.
        </p>
        <p>
          You’re welcome to quote short passages with a link back, and nothing here limits fair use or similar rights under
          your local law. Please ask before republishing whole pages or copying the site. Other names and works mentioned here
          belong to their owners.
        </p>

        <h2>No warranty</h2>
        <p>
          WeekMark is provided “as is” and “as available.” We test the calculations and fix mistakes when we find them, but we
          can’t promise that the site will always be available, free of errors or right for your purpose.
        </p>

        <h2>Limits on liability</h2>
        <p>
          As far as the law allows, WeekMark isn’t liable for any loss or damage that comes from using the site, being unable
          to use it, or relying on its results. Some places don’t allow limits like these, so parts of this section may not
          apply to you. Nothing in these terms takes away rights that the law says can’t be waived.
        </p>

        <h2>Links to other sites</h2>
        <p>Some pages link to websites we don’t run. We aren’t responsible for their content or how they handle your data.</p>

        <h2>Changes and questions</h2>
        <p>
          We may update the site or these terms, and the date at the top will change when we do. If something here is unclear,
          use the <a href="/contact">contact page</a>.
        </p>
      </div>
    </>
  );
}

export function Contact() {
  return (
    <>
      <PageTitle title="Contact">Found a wrong number, a bug, or something missing? Email is the best way to reach us.</PageTitle>
      <div className="prose">
        <p className="text-xl">
          <Email />
        </p>
        <p>WeekMark is a small independent site, so a reply may take a few business days.</p>

        <h2>What to include</h2>
        <ul>
          <li>
            <strong>Bug reports:</strong> the page, your device and browser, what you did, and what happened instead of what you
            expected. A screenshot helps.
          </li>
          <li>
            <strong>Calculation corrections:</strong> the settings you used, the result you saw, and the result you expected. If
            you have a source, add the link. Made-up dates are fine as long as they show the problem.
          </li>
          <li>
            <strong>Feature requests:</strong> what you’re trying to work out, and what gets in the way today.
          </li>
          <li>
            <strong>Privacy questions:</strong> what you’d like to know, or the part of the <a href="/privacy">privacy page</a>{' '}
            that’s unclear.
          </li>
        </ul>

        <h2>What to leave out</h2>
        <p>
          Please don’t send sensitive personal data. That includes ID or passport numbers, bank or card numbers, passwords,
          medical records and private files. We never need any of it to help you. Before you attach a screenshot, crop out
          anything you’d rather keep to yourself.
        </p>
        <p>We use your email address and message to answer you, not for marketing.</p>

        <h2>Before you write</h2>
        <p>
          WeekMark can’t tell you how long you’ll live or give personal medical, legal or financial advice. The{' '}
          <a href="/about">about page</a> covers how far to trust the numbers, and the <a href="/terms">terms of use</a> cover
          the rest.
        </p>
      </div>
    </>
  );
}

export function NotFound() {
  return (
    <>
      <PageTitle title="This page isn’t here">The address may be mistyped, or the page may have moved.</PageTitle>
      <a href="/" className="btn btn-solid">
        See your life in weeks
      </a>
    </>
  );
}
