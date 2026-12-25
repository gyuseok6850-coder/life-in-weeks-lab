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

        <h2>Advertising</h2>
        <p>
          WeekMark doesn’t show ads today. If that changes, we’ll update this page first to name the ad provider, explain any
          cookies it uses and tell you how to opt out, and we’ll ask for consent where the law requires it. What you enter
          into the calculators won’t be shared with advertisers.
        </p>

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
