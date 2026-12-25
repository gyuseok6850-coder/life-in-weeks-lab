import { DataTable, GuideArticle, Source } from '../../components/GuideParts';
import { posterDpi } from '../../lib/guideMath';

const PRINTS = [
  { label: '3.6 × 4.5 in', metric: '9 × 11 cm', width: 3.6, use: 'Notebook or journal' },
  { label: '4 × 5 in', metric: '10 × 13 cm', width: 4, use: 'Small frame on a desk' },
  { label: '8 × 10 in', metric: '20 × 25 cm', width: 8, use: 'Wall, from arm’s length' },
  { label: '16 × 20 in', metric: '41 × 51 cm', width: 16, use: 'Too soft up close' },
];

/** Keeps a measurement on one line. */
const unbroken = (text: string) => text.replaceAll(' ', '\u00a0');

export function MementoMoriGrid() {
  return (
    <GuideArticle path="/guides/memento-mori-grid-explained">
      <p className="text-xl leading-normal">
        A memento mori grid is a sheet of about 4,000 small marks, one for each week of a long life, with the weeks you’ve lived
        filled in. “Memento mori” is Latin for “remember that you must die.” The picture is recent. The habit behind it is about
        two thousand years old.
      </p>

      <h2>What the Stoics were after</h2>
      <p>
        Stoic writers in Rome practiced thinking about death, and the purpose was practical. Someone who remembers that time runs
        out is less likely to hand it to whoever asks. Seneca argued in{' '}
        <Source href="https://en.wikisource.org/wiki/On_the_shortness_of_life/Chapter_I">On the Shortness of Life</Source> that
        life is long enough, and that the trouble is how much of it we waste.
      </p>
      <p>
        In <Source href="https://standardebooks.org/ebooks/seneca/moral-letters-to-lucilius/richard-m-gummere/text/letter-101">a letter to his friend Lucilius</Source>{' '}
        he put it as bookkeeping: “Let us postpone nothing. Let us balance life’s account every day.” It’s an accountant’s image,
        and it makes him a fair ancestor of anyone who fills in a dot at the end of the week.
      </p>
      <p>
        You may also have heard about the slave who stood behind a victorious Roman general and whispered “memento mori.” The
        best-known source is the Christian writer Tertullian, around the year 197. In{' '}
        <Source href="https://www.tertullian.org/anf/anf03/anf03-05.htm">his version</Source> the voice tells the general to look
        behind him and remember that he’s only a man. The famous phrase isn’t in it.
      </p>

      <h2>From skulls to squares</h2>
      <p>
        For centuries the reminder was an object: a skull in a painting, an hourglass on a gravestone, a ring with a tiny
        skeleton. The grid arrived with the internet. Tim Urban’s 2014 post{' '}
        <Source href="https://waitbutwhy.com/2014/05/life-weeks.html">“Your Life in Weeks”</Source> drew a whole life as rows of
        boxes, and Oliver Burkeman’s 2021 book <cite>Four Thousand Weeks</cite> made the number itself famous. Eighty years of 52
        weeks is 4,160.
      </p>
      <p>
        The two kinds of reminder do different things. A skull tells you that life ends. A grid tells you roughly how much of it
        there is and where you’re standing, which gives you something to work with.
      </p>

      <h2>Why a picture lands when a number doesn’t</h2>
      <p>
        You already knew you wouldn’t live forever. What a grid adds is proportion. It turns time, which you can’t look at, into
        an area, which you can. School, a job or a marriage becomes a patch with edges, and you can compare one with another at a
        glance.
      </p>
      <p>
        There’s some evidence that noticing an ending changes how people behave. In{' '}
        <Source href="https://www.psychologicalscience.org/news/releases/making-the-most-of-it-study-reveals-motivating-factor-for-enjoying-the-present.html">
          a 2008 study by the psychologist Jaime Kurtz
        </Source>
        , students six weeks from graduation wrote about college every day for two weeks. Those nudged to see graduation as close
        reported joining in more than those nudged to see it as far away. It’s one study, and leaving college isn’t dying, so
        take it as a hint. An ending you can see may help you turn up for what comes before it.
      </p>

      <h2>Living with one on the wall</h2>
      <p>The same picture can steady one person and frighten another. A few habits keep it on the right side.</p>
      <ul>
        <li>
          <strong>Choose the spot with care.</strong> A hallway or a desk is good. The wall facing your bed at 3 a.m. isn’t.
        </li>
        <li>
          <strong>Update it rarely.</strong> Once a month is plenty, and once a year on your birthday is better. Crossing off
          every week starts to feel like a countdown.
        </li>
        <li>
          <strong>Mark what happened.</strong> Name a few weeks: a move, a birth, the trip where it rained for nine days. A grid
          with names on it is a record of a life.
        </li>
        <li>
          <strong>Leave the empty part empty.</strong> It isn’t a planner, and nothing is overdue.
        </li>
        <li>
          <strong>Ask the people you live with.</strong> They’ll see it every day too, and one of them may be grieving.
        </li>
      </ul>
      <p>
        If it stops helping, take it down. The Stoics meant the exercise to leave them calmer. If thoughts about death are
        frequent or frightening, a poster is no use, and a doctor or therapist can be.
      </p>

      <h2>Printing the WeekMark poster</h2>
      <p>
        The <a href="/">poster on the home page</a> downloads as a PNG of 1,080 × 1,350 pixels. That 4:5 shape is made for phone
        screens, and it prints nicely as long as you keep it small.
      </p>
      <DataTable
        caption="How sharp it looks at each size"
        corner="Print size"
        columns={['Pixels per inch', 'Good for']}
        align="left"
        rows={PRINTS.map((p) => ({ label: `${unbroken(p.label)} (${unbroken(p.metric)})`, cells: [String(posterDpi(p.width)), p.use] }))}
      />
      <ul>
        <li>
          <strong>Go for 8 × 10 inches if it’s for a wall.</strong> It’s a standard frame size with exactly the right shape, so
          nothing gets cropped. A print shop may warn you about resolution, since 300 pixels per inch is the usual advice. The
          dots and large figures hold up well at 135. The smallest labels will look slightly soft.
        </li>
        <li>
          <strong>Switch the site to its light theme first.</strong> The poster copies whichever theme you’re using, and the dark
          one uses a lot of ink.
        </li>
        <li>
          <strong>Print at “fit,” not “fill.”</strong> Letter and A4 paper are narrower in shape than the poster, so “fill” cuts
          off the sides. Fit it to the page and trim the spare strips.
        </li>
        <li>
          <strong>Use matte paper.</strong> The weeks ahead are small, pale dots, and glare hides them.
        </li>
        <li>
          <strong>For a bigger piece, use a bigger frame.</strong> An 8 × 10 print with a wide mat around it looks better than the
          same file stretched to poster size.
        </li>
      </ul>
      <p>
        Send yourself the downloaded file and not a screenshot, because some messaging apps shrink images. Then pick the week
        you’re in and find something to put in it. If you’d like help with that part, read{' '}
        <a href="/guides/how-to-read-your-life-in-weeks">how to read your life in weeks</a>.
      </p>
    </GuideArticle>
  );
}
