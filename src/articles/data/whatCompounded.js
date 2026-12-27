/**
 * Public edition of "What compounded — 2026 at Delphi".
 * Focused on the engineering, product craft, leadership lessons, and compounding systems of the year.
 */

export const WHAT_COMPOUNDED_ARTICLE = {
  slug: 'what-compounded',
  title: 'What compounded',
  subtitle: '2026 at Delphi',
  author: 'Spencer',
  date: 'December 2026',
  readMinutes: 31,
  traveledNote:
    'How a year of engineering work at Delphi built on itself — from a January trace harness to a twelve-week rebuild, global search, Perspectives, and agents opening pull requests before morning.',

  lenses: [
    {
      id: 'full',
      label: 'Full essay',
      shortLabel: 'Full',
      description: 'The complete account of what we built in 2026 with all eight interactive exhibits inline.',
    },
    {
      id: 'systems',
      label: 'Technical systems',
      shortLabel: 'Systems',
      description: 'Focuses on Argus, retrieval, domain modeling, Debezium/Kafka cutover, global search, the data platform, and automated eval loops.',
    },
    {
      id: 'product',
      label: 'Product & craft',
      shortLabel: 'Product',
      description: 'Focuses on conversational quality, Search & Discover, Perspectives, the pronoun experiment, dynamic profiles, and a network of ideas.',
    },
    {
      id: 'leadership',
      label: 'Leadership & bets',
      shortLabel: 'Leadership',
      description: 'Focuses on calling for the rebuild, sequencing the team, deleting Slack for eight days, scope tradeoffs, and what compounded.',
    },
    {
      id: 'highlights',
      label: 'Quick scan',
      shortLabel: 'Scan',
      description: 'Condenses every section to its core takeaway, pull quote, and interactive exhibit — expand any section inline whenever you want the full story.',
    },
  ],

  prologue: [
    {
      type: 'p',
      text: 'I think it was our first all-hands back from winter break in January. I remember being sick of going in circles.',
    },
    {
      type: 'p',
      text: 'We’d fix something. A customer would be happy. A few weeks later, we’d be back in the same conversation, looking at a different example of what felt like the same problem. We were working so goddamn hard. I wanted to know what we’d have to show for it.',
    },
    {
      type: 'p',
      text: 'I said something along these lines. This year, I want the things we build to be composable. I want our work to compound. I want something I do in January to make it possible for somebody else to do something in June that neither of us can quite imagine yet. I want the technology we build to make us an exceptional engineering team. And I want to get to December, look back at the year and be genuinely proud of what we did.',
    },
    {
      type: 'quote',
      text: 'And guess what? I fucking am.',
    },
    {
      type: 'p',
      text: 'This is the story of what happened across that year — and what became of the small thing I built in January.',
    },
  ],

  movements: [
    {
      id: 'argus',
      period: 'Jan – Winter',
      title: 'A complaint becomes an experiment',
      shortTitle: 'Argus & evals',
      desc: 'Argus, the Nigeria test and the cost of too much context.',
      sectionId: 'i-wanted-to-replay-the-complaint',
    },
    {
      id: 'decision',
      period: 'Feb – Spring',
      title: 'The decision to start over',
      shortTitle: 'Starting over',
      desc: 'Why replacing individual services stopped paying off.',
      sectionId: 'i-had-helped-us-live-with-it',
    },
    {
      id: 'rebuild',
      period: 'Apr – Jun',
      title: 'Leading the rebuild',
      shortTitle: 'Leading the rebuild',
      desc: 'The two repositories, eight days away and the price of saying yes.',
      sectionId: 'the-old-code-knew-what-to-build',
    },
    {
      id: 'cutover',
      period: 'Spring – Jul',
      title: 'Two products, one cutover',
      shortTitle: 'Zero-downtime cutover',
      desc: 'Rehearsals, one-way replication and the morning after.',
      sectionId: 'two-live-products',
    },
    {
      id: 'search',
      period: 'Summer – Fall',
      title: 'Finding the person with the experience',
      shortTitle: 'Search & data platform',
      desc: 'Search, the data platform, identity and what visitors actually did.',
      sectionId: 'whos-been-through-this',
    },
    {
      id: 'perspectives',
      period: 'Fall – Dec',
      title: 'A search result becomes a product',
      shortTitle: 'Perspectives & profiles',
      desc: 'Perspectives, the pronoun problem and the profile as an invitation.',
      sectionId: 'one-bot-with-five-names',
    },
    {
      id: 'agents',
      period: 'Oct – Dec',
      title: 'The agents take a turn',
      shortTitle: 'The agent loop',
      desc: 'How an evaluation became an assignment and a log became a PR.',
      sectionId: 'give-the-agent-a-hill-to-climb',
    },
    {
      id: 'reflection',
      period: 'Looking back',
      title: 'What I meant in January',
      shortTitle: 'Looking back',
      desc: 'How a year of building blocks compounded into something none of us pictured at the start.',
      sectionId: 'what-i-meant-in-january',
    },
  ],

  sections: [
    {
      id: 'i-wanted-to-replay-the-complaint',
      movement: 'argus',
      dateLabel: 'January — Argus',
      shortLabel: 'Jan · Argus traces',
      title: 'I wanted to replay the complaint',
      lenses: ['systems', 'product'],
      summary:
        'Standardized agent traces and built Argus so any disappointing production conversation could be replayed by trace ID with a swapped prompt or retriever.',
      blocks: [
        {
          type: 'p',
          text: 'I was the founding engineer at Delphi. We built digital representations of people. You could give us your writing, interviews and other material, and someone could have a conversation with a digital mind grounded in that body of work. When a customer told us, “That doesn’t sound like me,” they were describing the entire product in five words.',
        },
        {
          type: 'p',
          text: 'We’d spent much of the previous year rebuilding how we ingested content, organized it into a knowledge graph and retrieved it. We’d also changed models without evaluating the change at scale. Some of our most useful information about quality came from people being unhappy enough to write to us.',
        },
        {
          type: 'p',
          text: 'I could look at a bad answer and come up with ten plausible fixes. Did we misunderstand the question? Miss an important passage? Find it and bury it under twenty other passages? Did we give the model everything it needed and then tell it to write in a way this person never would?',
        },
        { type: 'h3', text: 'One trace ID' },
        {
          type: 'p',
          text: 'I wanted to take the conversation that had disappointed someone and ask what would have happened if we’d made one different decision.',
        },
        {
          type: 'p',
          text: 'The first job was getting observability right. We standardized the shape of an agent trace so I could separate the user’s request and conversation history from the internal steps the agent took and the answer it produced. I built a harness called Argus. Give it a trace ID and I could replay the interaction, swap the retrieval implementation or prompt and compare the answers.',
        },
        {
          type: 'p',
          text: 'At first, I was the only person using it. I’d put two responses next to each other and stare at them. Sometimes I honestly couldn’t tell you whether I’d made the product better, worse or exactly the same.',
        },
        {
          type: 'p',
          text: 'I’d made the experiment repeatable. I was still figuring out how to make the judgment repeatable.',
        },
      ],
    },

    {
      id: 'when-somebody-else-built-on-it',
      movement: 'argus',
      dateLabel: 'January and February — Evaluation',
      shortLabel: 'Jan–Feb · Evaluation plugins',
      title: 'When somebody else built on it',
      lenses: ['systems'],
      compoundedFrom: ['i-wanted-to-replay-the-complaint'],
      summary:
        'Pulled Argus into plugins (inputs, system under test, evaluator); Sarosh plugged in a red-teaming agent, and regression suites like the Nigeria test turned complaints into nightly guardrails.',
      blocks: [
        {
          type: 'p',
          text: 'Argus got messy in exactly the way a useful personal tool gets messy. Every time I had a new question, I’d bolt on a way of answering it. Eventually I pulled it apart into plugins. Something supplied the inputs, something ran the system under test, and something evaluated the result.',
        },
        {
          type: 'p',
          text: 'I did that partly because I was tired of making my own life difficult. Then Sarosh, our head of AI, integrated a red-teaming agent. Where I’d been feeding the system recorded conversations, we could now put an active participant on the other side trying to break it. That felt phenomenal. Someone else had extended the tool by replacing one part of it.',
        },
        { type: 'h3', text: 'The Nigeria test' },
        {
          type: 'p',
          text: 'Ask a digital mind for the capital of Nigeria. It says Abuja. Did it pass?',
        },
        {
          type: 'p',
          text: 'If its source material didn’t substantiate the answer, it failed. We were asking a model that knew the answer to respect the limits of what this particular person had given us. Sometimes it would blurt the answer out and then, mid-sentence, acknowledge it wasn’t supposed to. By then we’d already streamed it to the user.',
        },
        {
          type: 'p',
          text: 'We kept shared regression cases and others specific to major customers. Some were runs of roughly twenty questions. “Where did you grow up?” was easy to test. “What was that like?” was where a system tuned for standalone answers could start to fall apart.',
        },
        {
          type: 'p',
          text: 'We could find a failure in production, collect similar traces into a dataset, test a fix and check the rest of the suite. We ran some evaluations nightly. Passing evaluations became part of changing a prompt or a model. Eventually the team shared ownership of Argus in the monorepo.',
        },
        {
          type: 'quote',
          text: 'A customer could report a problem once and keep us honest about it long after we’d forgotten the original conversation.',
        },
      ],
      exhibit: {
        id: 'argus-replay',
        kicker: 'Interactive Exhibit 01 · Argus Workbench',
        title: 'Replay a trace, swap a plugin, check the Nigeria test',
      },
    },

    {
      id: 'how-much-should-a-person-say',
      movement: 'argus',
      dateLabel: 'Winter — Conversational retrieval',
      shortLabel: 'Winter · Conversational retrieval',
      title: 'How much should a person say?',
      lenses: ['systems', 'product'],
      compoundedFrom: ['when-somebody-else-built-on-it'],
      summary:
        'Cut retrieved context by roughly two thirds while keeping multi-angle search, staying inside a 3–5s latency budget so models could keep the human detail that makes a conversation worth continuing.',
      blocks: [
        {
          type: 'p',
          text: 'We thought that if we gave the model more of a person’s knowledge, it could answer the question and use an interesting detail to take the conversation somewhere natural. Sometimes it worked. Sometimes it read a lot, missed the point and gave a very long answer that ignored our instructions.',
        },
        {
          type: 'p',
          text: 'We needed a response in about three to five seconds, retrieval included. On some models, turning up reasoning could add fifteen seconds. Asking another model to compress an enormous pile of passages would mean paying to process that pile all over again.',
        },
        { type: 'h3', text: 'Search broadly. Choose carefully.' },
        {
          type: 'p',
          text: 'Our query planner was already generating hypothetical passages, questions and topics to help find the real ones. We searched several angles in parallel. Each new angle brought back more text, often overlapping pieces of the same document. It finally struck me that we were asking more questions of the index, but the person sitting there had still asked us one question.',
        },
        {
          type: 'p',
          text: 'We taught the planner to distinguish an invitation like “Tell me about your childhood” from a narrow factual question. We adjusted similarity thresholds, fused ranked results and merged overlapping passages from the same document. In some cases we cut the retrieved text by roughly two thirds while still searching from several angles.',
        },
        {
          type: 'p',
          text: 'Argus let us check two different things. For questions with known evidence, we could measure how much of it we retrieved and how much of what we retrieved was useful. Then we could evaluate the actual conversation.',
        },
        {
          type: 'p',
          text: 'A story about your dad teaching you to surf might look irrelevant to “Where did you grow up?” It might also be the one detail that makes me want to hear more. I wanted a system that could afford to keep that detail.',
        },
        {
          type: 'p',
          text: 'We also ran bigger, slower models offline to see what a good answer could look like. We used those examples to improve instructions for cheaper models. We could spend a lot more intelligence improving the experience than we could afford to spend on any one turn.',
        },
      ],
    },

    {
      id: 'i-had-helped-us-live-with-it',
      movement: 'decision',
      dateLabel: 'February and March — The case for rebuilding',
      shortLabel: 'Feb–Mar · The rebuild bet',
      title: 'I had helped us live with it',
      lenses: ['leadership', 'systems'],
      summary:
        'After months of incremental service rewrites and painful translation bugs, a PlanetScale migration proposal grew into a full twelve-week product rebuild.',
      blocks: [
        {
          type: 'p',
          text: 'I joined Delphi as the first employee, about eight months in. Some of the most consequential decisions about the system had already been made. We were off to the races. I was good at being the guy who could get something out the door under almost any constraint.',
        },
        {
          type: 'p',
          text: 'I’m less proud of how long it took me to ask whether we should keep accepting those constraints. Every time I managed to deliver, I made it a little easier for us to put off that conversation.',
        },
        {
          type: 'p',
          text: 'As the product grew after our Series A in 2025, the architectural debt got harder to live with. Memory use was painful. We were shipping features on top of shaky foundations and spending too much time repairing them. I started replacing services incrementally, moving them from the Python Prisma client to SQLAlchemy. By the end of the year I’d rewritten the service that hosted the conversational agent. That’s how I knew it well enough to build Argus.',
        },
        {
          type: 'p',
          text: 'The individual services improved. Behind each clean interface, though, we’d written another translation of what the business actually meant. Different features had their own versions of the same concepts. Bugs kept turning up in the translation.',
        },
        { type: 'h3', text: 'The proposal that kept growing' },
        {
          type: 'p',
          text: 'I originally proposed a database move to PlanetScale. We’d replace the last uses of Prisma, use database branching and clean up the schema over time. I considered freezing the API and putting an adapter underneath it. That would have preserved years of confusing decisions in the contract. I knew what maintaining those adapters cost because I’d written so many of them.',
        },
        {
          type: 'p',
          text: 'In March I wrote the proposal as the scope grew from a database move into a product rebuild. Other senior engineers independently reviewed the problem and agreed. Engineering leaders we consulted pressed us to be realistic about the timeline. A month became two. Two engineers became the whole team. We eventually committed to twelve weeks.',
        },
        {
          type: 'p',
          text: 'I’d spent most of my career saying, “I can make that work.” Now I was asking the company to change its plans.',
        },
      ],
    },

    {
      id: 'which-one-is-me',
      movement: 'decision',
      dateLabel: 'Spring — Designing the domain',
      shortLabel: 'Spring · User-centered domain',
      title: 'Which one is me?',
      lenses: ['systems', 'product'],
      compoundedFrom: ['i-had-helped-us-live-with-it'],
      summary:
        'Flipped the core domain from clone-centric to user-centric — separating authentication, profile, digital mind, entitlements, and threads so engineers and agents could guess how things worked and be right.',
      blocks: [
        {
          type: 'p',
          text: 'Here’s a question that used to make our software surprisingly complicated. When I pick a username, who does it belong to?',
        },
        {
          type: 'p',
          text: 'A user could have several clones, our old word for digital minds. A clone could have several people creating or managing it. If we wanted to show your identity somewhere in the product, we had to figure out which clone was active, which one was the default and which pieces of state belonged to whom. A perfectly reasonable React component could end up needing a whole theory of Delphi’s history.',
        },
        {
          type: 'p',
          text: 'That arrangement made more sense when a creator was managing something they could send out through a link, embed, phone number or API. We were trying to build a network where anybody could show up as themselves.',
        },
        {
          type: 'quote',
          text: 'In the old product, you owned a Delphi. In the product we wanted to build, you were your Delphi.',
        },
        {
          type: 'p',
          text: 'We put the user at the center. Authentication accounts, a profile and a digital mind had distinct jobs and lifecycles. Your profile was how I could visit you. Your mind could speak on your behalf. Either could arrive later in onboarding. A subscription gave you entitlements. Threads and messages described the conversations. In the ordinary case, there was one mind per identity.',
        },
        {
          type: 'p',
          text: 'We examined normalization, relationships and indexing. We found tables for dead features that still sat on the path to live data. Even the vocabulary in the schema preserved product decisions we’d abandoned. We finally had three years of experience with the product to draw on. I wanted to design the system we’d choose if we were starting that day with everything we now knew.',
        },
        {
          type: 'p',
          text: 'Giving up some flexibility made a whole category of questions disappear. I wanted a new engineer, or an agent reading the repo for the first time, to be able to guess how something worked and usually be right.',
        },
      ],
    },

    {
      id: 'the-old-code-knew-what-to-build',
      movement: 'rebuild',
      dateLabel: 'April — A new codebase',
      shortLabel: 'Apr · Two-repo spec bridge',
      title: 'The old code knew what to build',
      lenses: ['systems'],
      compoundedFrom: ['which-one-is-me'],
      summary:
        'Kept implementation agents isolated from old patterns: agents in the old repo extracted specs and edge cases, while agents in the new repo built cleanly from one working vertical slice.',
      blocks: [
        {
          type: 'p',
          text: 'A competitor could look at the product we’d spent three years figuring out and build a version of it with coding agents. They’d get to learn from our product decisions without inheriting our technical debt. We knew more about Delphi than anybody in the world. I wanted us to have that advantage, too.',
        },
        {
          type: 'p',
          text: 'We deliberately kept the implementation agents in the new repository away from the old one. I didn’t want a fresh context window full of the exact patterns we were trying to get rid of. We gave agents in the old repository a different job. Interrogate the code. Reconstruct the product. Write down the behavior, edge cases and acceptance criteria.',
        },
        {
          type: 'quote',
          text: 'The old system knew what to build. The new one knew how to build it. The spec was the way they talked to each other.',
        },
        {
          type: 'p',
          text: 'We found plenty of bugs in the process. A person still had to judge whether a weird behavior was a mistake or something a paying customer depended on.',
        },
        { type: 'h3', text: 'One working path through the whole stack' },
        {
          type: 'p',
          text: 'I spent the early stretch iterating on the schema, then established boundaries. A core module owned the domain. The API translated it into contracts we could send over the wire. OpenAPI drove client generation. On the React side we standardized on React Query for server state and built out a small design system.',
        },
        {
          type: 'p',
          text: 'We got far enough through the stack to create an account and log back in. That gave the next engineer and the next agent a working example. Then we could feed in another specification and repeat the process across features.',
        },
        {
          type: 'p',
          text: 'Later, when the interface looked like Delphi again, we could put the two versions side by side in a browser and test them against each other, down to the visual details. For an uncomfortable stretch in the middle, all we had was a growing collection of working parts and our judgment about how they’d come together.',
        },
      ],
    },

    {
      id: 'eight-days-without-slack',
      movement: 'rebuild',
      dateLabel: 'Midway through the rebuild — Leadership',
      shortLabel: 'Mid-rebuild · The onion & 8 days offline',
      title: 'Eight days without Slack',
      lenses: ['leadership'],
      compoundedFrom: ['the-old-code-knew-what-to-build'],
      summary:
        'Sequenced the rebuild like an onion so inner rings stabilized before onboarding the full team — then deleted Slack for eight days in Turks and Caicos and learned the difference between a plan changing and a project going wrong.',
      blocks: [
        {
          type: 'p',
          text: 'I thought of the product as an onion. Authentication, users, minds and chat sat near the center. Creator features depended on those decisions. If somebody started an outer layer too early, they’d have to invent an inner one to finish their job. We could recreate the old architecture just by putting too many good engineers to work in parallel.',
        },
        {
          type: 'p',
          text: 'I mapped the dependencies and brought people in as the work opened up. For roughly six weeks, parts of the team could still ship features. By the midpoint the whole engineering team was on the rebuild. The full pause in product development lasted about half as long as the project.',
        },
        {
          type: 'p',
          text: 'Around that handoff, I went to Turks and Caicos with my family. I worked like hell beforehand to finish the pieces other people needed, wrote a handoff document and deleted Slack from my phone. Eight days.',
        },
        { type: 'h3', text: 'How did it go?' },
        {
          type: 'p',
          text: 'Somewhere between everything I’d planned for and a real test of what I’d underestimated.',
        },
        {
          type: 'p',
          text: 'Onboarding brand-new context into the middle of a moving project turned out to be much harder than I’d anticipated. The people who understood the old system were also the ones we could least afford to pull away from it.',
        },
        {
          type: 'p',
          text: 'At the same time, the team made decisions I hadn’t planned for, and very little needed undoing. I came back proud of them, proud of myself for getting out of the way and a little clearer about how I’d decided what to delegate. Some things I’d held onto could have gone to someone else. Some things I’d been eager to hand off were just stressful, and mine to deal with.',
        },
        {
          type: 'p',
          text: 'I could feel the difference between a plan changing and a project going wrong. I’d spent a lot of energy treating them as the same thing.',
        },
      ],
      exhibit: {
        id: 'domain-onion',
        kicker: 'Interactive Exhibit 02 · Rebuild Architecture',
        title: 'The domain flip, two-repo bridge, and 12-week onion sequencer',
      },
    },

    {
      id: 'the-cost-of-saying-yes',
      movement: 'rebuild',
      dateLabel: 'Midway through the rebuild — Scope',
      shortLabel: 'Mid-rebuild · Scope & saying yes',
      title: 'The cost of saying yes',
      lenses: ['leadership', 'product'],
      summary:
        'Kept every high-paying customer through the migration by fitting premium features in — while learning how important it is to make the true cost of every “yes” visible.',
      blocks: [
        {
          type: 'p',
          text: 'Every rebuild eventually collides with the same reasonable question. Were we really going to take twelve weeks to rewrite the platform and then tell paying customers they were losing features they relied on?',
        },
        {
          type: 'p',
          text: 'I’d originally wanted to cut scope aggressively so we could get back to shipping new product as fast as possible. Yet as it started to look like we might actually pull the rebuild off, it got harder and harder to say no. Of course we could fit one more thing in. There was that guy again.',
        },
        {
          type: 'p',
          text: 'I’d asked the entire engineering team to make this bet. I was trying to stay honest about how hard the work really was while giving everyone enough confidence to keep pushing. Some days I had very little of that confidence left over for myself.',
        },
        { type: 'h3', text: 'A lesson I’m still carrying' },
        {
          type: 'p',
          text: 'The premium features mattered to people. We kept every high-paying customer through the migration. I’m proud of that, and I’m glad we didn’t make those people pay for our decision to start over.',
        },
        {
          type: 'p',
          text: 'I also know how satisfying it felt to be the person who could say yes. I wish I’d been just as good at making the price of each yes visible — which other thing it would delay, and which risk we’d carry for longer.',
        },
      ],
    },

    {
      id: 'two-live-products',
      movement: 'cutover',
      dateLabel: 'Spring into July — Moving the data',
      shortLabel: 'Spring–Jul · Debezium & Kafka CDC',
      title: 'Two live products',
      lenses: ['systems'],
      compoundedFrom: ['which-one-is-me'],
      summary:
        'Started Debezium → Kafka change capture before taking the bulk snapshot, ran both through shared transform logic, and rehearsed endlessly by rebuilding staging from snapshots.',
      blocks: [
        {
          type: 'p',
          text: 'We started the data migration before we knew we were going to rebuild the product. Constraints in the old schema ruled out the way we’d hoped to use AWS Database Migration Service. We built our own path. Once we controlled the translation, we could change the shape of the destination much more radically than we’d first imagined.',
        },
        { type: 'h3', text: 'Capture first, then copy' },
        {
          type: 'p',
          text: 'Debezium captured changes and published them to Kafka. We started that stream before taking the snapshot. We chose overlap so there wouldn’t be a gap between the bulk copy and the stream. We used ordered processing and upserts with timestamps where available to handle repeat events.',
        },
        {
          type: 'p',
          text: 'A snapshot row and a live change could go through the same transformation logic. We mapped dependencies explicitly for the pivotal tables. Users, clones and their relationships had to be in place for the work that followed. One old record could require joins and writes across several new ones. Redis cached key mappings and expensive lookups. Nothing lived exclusively there.',
        },
        { type: 'h3', text: 'Rehearse while building' },
        {
          type: 'p',
          text: 'We kept dropping the smaller staging database and rebuilding it from snapshots. Everyone using the new product was exercising migrated data. The workstreams that had seemed so daunting to run in parallel were testing each other every day.',
        },
        {
          type: 'p',
          text: 'Messages and content moved close to one for one. We could compare checksums over a common representation. For the more complex ownership changes, we relied heavily on rehearsals and inspection. Our checks shared transformation code with the migration. They could agree even if we’d encoded a bad assumption on both sides.',
        },
        {
          type: 'p',
          text: 'When we graduated to production snapshots, manual audits caught bugs we’d missed in staging. We fixed them and ran the migration again. By the time we were ready to send customers over, change capture had been keeping the new database current for days.',
        },
      ],
    },

    {
      id: 'the-morning-after',
      movement: 'cutover',
      dateLabel: 'July — Cutover',
      shortLabel: 'Jul · Zero-downtime cutover',
      title: 'The morning after',
      lenses: ['systems', 'leadership'],
      compoundedFrom: ['two-live-products', 'the-old-code-knew-what-to-build'],
      summary:
        'Cut over via DNS in twelve weeks with zero downtime and zero churn among high-paying customers — and suddenly fixing bugs felt effortless again.',
      blocks: [
        {
          type: 'p',
          text: 'After all that work, the switch itself was a DNS change.',
        },
        {
          type: 'p',
          text: 'We had two complete products running. During propagation some visitors still reached the old one. Writes there continued to flow forward. Writes to the new product stayed there, so someone on the old version could see stale information. Once we’d accepted new writes, changing DNS back alone couldn’t have restored the full state of the system.',
        },
        {
          type: 'p',
          text: 'We knew the limits of that arrangement. Forward replication couldn’t, by itself, settle every possible conflict between writes on both sides.',
        },
        {
          type: 'p',
          text: 'We cut over in twelve weeks. Customers experienced zero downtime. We retained every high-paying customer through the transition.',
        },
        {
          type: 'quote',
          text: 'Mostly it was just, holy shit, we did it.',
        },
        { type: 'h3', text: 'What felt different' },
        {
          type: 'p',
          text: 'For the first time in months, the code we spent our days working on was the code our customers were using. That felt like freedom.',
        },
        {
          type: 'p',
          text: 'There were edge cases. We spent the next couple of weeks stabilizing the product and working through problems with customers. We could start building again, but we weren’t ready to go full speed on new features the day we switched over.',
        },
        {
          type: 'p',
          text: 'The change I remember most clearly was how quickly we could fix things. Engineers kept telling me how easy it had become to find the problem and make the change. I wish I’d measured the change in resolution time. What I remember is the relief.',
        },
        {
          type: 'p',
          text: 'The first real test of what we’d bought with those twelve weeks arrived when we asked a question that turned the old product inside out.',
        },
        {
          type: 'p',
          text: 'Until then, somebody arrived at Delphi knowing who they wanted to talk to. What if they arrived knowing only what was going on in their life?',
        },
      ],
      exhibit: {
        id: 'cutover-simulator',
        kicker: 'Interactive Exhibit 03 · Migration Pipeline',
        title: 'Step through the zero-downtime cutover and one-way DNS switch',
      },
    },

    {
      id: 'whos-been-through-this',
      movement: 'search',
      dateLabel: 'Summer — Search and Discover',
      shortLabel: 'Summer · Global search',
      title: 'Who’s been through this?',
      lenses: ['systems', 'product'],
      compoundedFrom: ['which-one-is-me', 'the-morning-after'],
      summary:
        'Built global search across minds using the new user model; capping each person at 3 docs with log(library size) damping lifted strong fits from 3.7 to 4.9 and cut mega-profile share from 50% to 32%.',
      blocks: [
        {
          type: 'p',
          text: 'A creator used to bring us their audience. You’d follow a link, visit an embedded experience, dial a number or talk through an integration. We knew which mind you wanted before you said a word. Retrieval meant finding the right material inside that person’s knowledge graph.',
        },
        {
          type: 'p',
          text: 'Now imagine opening Delphi and typing, “I’m struggling with my kid’s behavior.” There’s no name in that sentence. There’s no request for a particular profession. You’re hoping somebody has been where you are.',
        },
        {
          type: 'p',
          text: 'I owned Search and Discover end to end. We wanted people to come to Delphi as a destination. The new user model gave us a single identity to search across. We’d consolidated deployments, too. We could change the search experience across the stack and ship it together.',
        },
        { type: 'h3', text: 'The first version rewarded talking a lot' },
        {
          type: 'p',
          text: 'We built global indexes across material we’d previously searched one mind at a time. Each matching document was a vote for the person behind it. A prolific podcaster had an incredible number of opportunities to win.',
        },
        {
          type: 'p',
          text: 'We capped each person’s contributions at three matching documents, gave successive matches diminishing credit and damped the score by the logarithm of their library size. A large body of work still counted. It couldn’t win simply by filling the ballot box.',
        },
        {
          type: 'p',
          text: 'On a hundred real queries, strong fits in the first twenty rose from 3.7 to 4.9 on average. The largest profiles’ share of those slots fell from 50% to 32%. We were finding more good people by giving each one fewer votes.',
        },
        {
          type: 'p',
          text: 'But there was a harder question inside that result. Someone could have published five hundred interviews with founders. Someone else could have built a company, sold it and written almost nothing about the experience.',
        },
        {
          type: 'p',
          text: 'If you were thinking of selling your own company, which one would you want to talk to? And how would we even find the second one?',
        },
      ],
    },

    {
      id: 'a-person-before-an-account',
      movement: 'search',
      dateLabel: 'Summer and fall — The data platform',
      shortLabel: 'Summer–Fall · People data platform',
      title: 'A person before an account',
      lenses: ['systems'],
      compoundedFrom: ['which-one-is-me'],
      summary:
        'Introduced a canonical “person” entity separate from product accounts, storing raw payloads in S3, provenance-rich canonical state in Postgres, and rebuildable Turbopuffer search projections.',
      blocks: [
        {
          type: 'p',
          text: 'Sarosh led the data platform and the work on taste profiles. I led the product engineering work, and within the platform I owned the people and organization domains and their pipelines. We wanted to understand the professional world well beyond the set of people who’d signed up for Delphi.',
        },
        {
          type: 'p',
          text: 'We’d just spent months putting the user at the center of the product. Now we needed a separate concept of a person. That distinction was worth every bit of complexity it introduced.',
        },
        {
          type: 'p',
          text: 'The product knew you’d created an account. The platform might have evidence that you’d worked somewhere, followed someone or appeared on a podcast. We could use social connections to inform taste profiles, or connect a job to an organization and find people who’d worked there.',
        },
        { type: 'h3', text: 'How we kept the evidence' },
        {
          type: 'p',
          text: 'We kept raw payloads and change events in S3. We folded patches into normalized documents and maintained canonical state in Postgres. Search projections, including Turbopuffer indexes, could be rebuilt from it. The network graph in Neo4j still had its own authority, an exception to that pattern.',
        },
        {
          type: 'p',
          text: 'A fact could carry its source, observation time, confidence, verification status, the person’s claim or rejection, and a pointer back to the evidence. We kept competing versions. At read time we preferred the person’s own claim, then product sources, verification, confidence and recency.',
        },
        {
          type: 'p',
          text: 'Matching people was a separate problem. For an existing customer we started from the account and email. Exact identifiers like a LinkedIn URL helped connect records. A name alone was too weak. For an article or podcast we looked for additional anchors, such as an employer and a school.',
        },
        {
          type: 'p',
          text: 'The distinction I’d insist on today is simple. A URL can identify exactly one account and still be the wrong account for the person in front of you.',
        },
      ],
    },

    {
      id: 'the-right-to-say-thats-not-me',
      movement: 'search',
      dateLabel: 'The data platform — Designing for control',
      shortLabel: 'Data platform · Identity boundaries',
      title: 'The right to say “that’s not me”',
      lenses: ['systems', 'leadership'],
      compoundedFrom: ['a-person-before-an-account'],
      summary:
        'Identity resolution taught a sharp boundary: joining identities needs stricter evidence than suggesting a match, rejections must propagate downstream, and outside leads should guide questions rather than put words in someone’s mouth.',
      blocks: [
        {
          type: 'p',
          text: 'There’s a real gap between being able to explain where a fact came from and giving a person genuine control over what that fact does downstream.',
        },
        {
          type: 'p',
          text: 'Even when you track provenance carefully, identity resolution has subtle failure modes. A rejection that hides a link from normal reads still has to propagate into future matching rules. A threshold enforced in one service doesn’t automatically protect another service consuming the same evidence. And once two records get merged, un-merging them cleanly is much harder unless you design for reversibility from day one.',
        },
        { type: 'h3', text: 'The boundary I’d draw every time' },
        {
          type: 'p',
          text: 'I’d always require stronger evidence for joining identities than for suggesting a possible match. A person’s rejection has to shape future matching, not just hide a field at read time. Any consequential merge should leave a clean way back, and every person fact should carry an explicit policy for where it’s allowed to appear.',
        },
        {
          type: 'p',
          text: 'Those details mattered because we were about to use outside knowledge to guide an interview with someone’s digital mind. A lead could help us ask a better question. It could never, by itself, justify putting an answer in their mouth.',
        },
        {
          type: 'p',
          text: 'The question I want to ask about any future system like this is simple: what happens downstream when I tell it it’s wrong?',
        },
      ],
    },

    {
      id: 'the-things-youve-actually-done',
      movement: 'search',
      dateLabel: 'Search — Life eras and ranking',
      shortLabel: 'Search · Life eras & ranking',
      title: 'The things you’ve actually done',
      lenses: ['systems', 'product'],
      compoundedFrom: ['whos-been-through-this', 'a-person-before-an-account'],
      summary:
        'Used external career leads to interview minds into “life eras,” blended identity, content, and career indexes by query intent, and replaced brittle listwise LLM ordering with rubric scoring.',
      blocks: [
        {
          type: 'p',
          text: 'A job takes years. A blog post about the job can take an afternoon. We needed a way to make years of experience count even when the person hadn’t spent those years publishing.',
        },
        {
          type: 'p',
          text: 'We used an external career history as a set of leads for a research agent. If a profile suggested you worked somewhere, the agent could interview your digital mind about that period. What did you do there? What changed because you were there? What story did you tell about it later? The mind’s own material had to supply the substance.',
        },
        {
          type: 'p',
          text: 'It found chapters of a life that didn’t fit a résumé, too. Moving to a city. Getting married. The reasons for going somewhere and the things that happened once you got there. We called them life eras.',
        },
        {
          type: 'quote',
          text: 'Who you say you are. What you’ve said. What you’ve done.',
        },
        { type: 'h3', text: 'Three ways to find a person' },
        {
          type: 'p',
          text: 'For a name, identity dominated. For “sleep coach,” we gave profile, content and career evidence equal weight. For “I can’t sleep,” content led. We could search several interpretations in parallel. We put scores from different indexes on a common scale, blended weighted evidence and reciprocal rank fusion, and gave agreement across sources a bonus.',
        },
        {
          type: 'p',
          text: 'Except for name lookups, an evaluator could then review evidence for up to fifty candidates. Had they done the thing? Were they credible on this topic? Would someone recognize them? Asking a model to order the entire list made the middle shuffle between identical runs. We moved to scoring each person against a rubric and let code combine the scores.',
        },
        {
          type: 'p',
          text: 'Our later formula gave real-world standing considerable weight, with its full benefit reserved for strong matches. That was a product choice. A well-known person who cleared the relevance bar could still outrank a specialist. We’d reduced one advantage of being prolific. We still had to decide how much prominence should count.',
        },
      ],
    },

    {
      id: 'picking-someone-was-only-halfway',
      movement: 'search',
      dateLabel: 'Search — The experiment record',
      shortLabel: 'Search · Experiment record',
      title: 'Picking someone was only halfway',
      lenses: ['systems', 'product'],
      compoundedFrom: ['the-things-youve-actually-done'],
      summary:
        'Tested four rerankers offline and live: multi-dimensional rubric scoring raised nDCG@5 (0.73→0.78), lifted messaging from 18.4% to 22.8%, and nearly doubled 2+ message conversations (7.8%→14.1%).',
      blocks: [
        {
          type: 'p',
          text: 'A famous face could get a click. We wanted to know whether the visitor would actually send a message. That changed what we celebrated.',
        },
        {
          type: 'p',
          text: 'We tried four rerankers. First a general model assigned tiers and scores. Then a specialized evaluator answered a multiple-choice question per person, about three times faster at the median. The next version scored several dimensions independently. The fourth searched up to four interpretations of the query before running the same evaluation.',
        },
        { type: 'h3', text: 'What we could measure offline' },
        {
          type: 'p',
          text: 'On frozen candidate pools, a separate model graded relevance from zero to three. We measured how well the first five results put the strongest people near the top. The first switch took nDCG@5 from 0.70 to 0.81 on held-out catalog queries. In a separate comparison, scoring multiple dimensions moved it from 0.73 to 0.78 and halved the number of irrelevant people promoted into the first five.',
        },
        { type: 'h3', text: 'What visitors did' },
        {
          type: 'table',
          alignRight: true,
          headers: ['Visitor behavior', 'Tiered evaluator', 'Multiple dimensions'],
          rows: [
            ['Picked someone and messaged', '18.4%', '22.8%'],
            ['Reached two or more messages', '7.8%', '14.1%'],
          ],
        },
        {
          type: 'p',
          text: 'The first live comparison ran five days. The deeper engagement counts were 15 of 193 versus 27 of 191. That was encouraging, even on a modest sample. Expanding the query gave us 1.2 more top-graded people in the first fifteen offline; in roughly three days online we couldn’t detect a difference yet, so we kept that version to concentrate future work on one system.',
        },
      ],
      exhibit: {
        id: 'search-ranking-lab',
        kicker: 'Interactive Exhibit 04 · Search & Ranking Lab',
        title: 'Explore intent blending, ballot-box damping, and the live experiment record',
      },
    },

    {
      id: 'one-bot-with-five-names',
      movement: 'perspectives',
      dateLabel: 'Fall — Perspectives',
      shortLabel: 'Fall · Perspectives',
      title: 'One bot with five names',
      lenses: ['product', 'systems'],
      compoundedFrom: ['whos-been-through-this', 'how-much-should-a-person-say'],
      summary:
        'Streamed parallel perspectives across search results — then stopped thin-evidence bluffing by requiring one source-backed point in 20–35 words, speaker attribution, and verbatim quote checks.',
      blocks: [
        {
          type: 'p',
          text: 'If you tell us you’re thinking about leaving a startup, why make you open five profiles before you hear anything useful? For questions like that, we started asking the people we’d found for a short perspective. For a name or a job title, we could just show you the people.',
        },
        {
          type: 'p',
          text: 'I built a second agent alongside chat. We could share query expansion across the page, retrieve independently against each mind and stream several responses in parallel. The first time you looked at some of those pages, you’d swear one bot had written five answers and signed a different name to each.',
        },
        {
          type: 'p',
          text: 'I pulled the traces. The calls couldn’t see one another. We’d asked each model what a person would say. Wherever the evidence ran thin, the models filled in the gaps with the same perfectly reasonable advice.',
        },
        { type: 'h3', text: 'Give me one thing this person can back up' },
        {
          type: 'p',
          text: 'We changed the assignment. Find one position the person’s own words support. One might have written about the day they walked away from a company. Another might have hired people who’d just done it. Make one point in roughly twenty to thirty-five words. No “it depends.” No question back.',
        },
        {
          type: 'p',
          text: 'We also had to work out whose words they were. It’s alarmingly easy to turn a podcast guest’s story into the host’s experience.',
        },
        {
          type: 'p',
          text: 'For a live search, the writer could skip a person when the passages were thin, off topic or ambiguous about the speaker. For prepared cards we also required a verbatim supporting quote and checked that it appeared in the source. That check established that the words existed. We still had to evaluate their meaning and attribution. We tested both bluffing and passing up a good answer.',
        },
        {
          type: 'p',
          text: 'I’d rather show you six people with something to say than ten who all have an opinion.',
        },
      ],
    },

    {
      id: 'we-measured-the-pronoun',
      movement: 'perspectives',
      dateLabel: 'Perspectives — An experiment I keep thinking about',
      shortLabel: 'Perspectives · The pronoun trap',
      title: 'We measured the pronoun',
      lenses: ['product', 'systems'],
      compoundedFrom: ['one-bot-with-five-names'],
      summary:
        'Optimizing for “sounds like a person speaking” jumped the score from 37% to 90% — by making 35 of 49 people open with “I don’t buy…” Teaching us that five individually good answers can make a lousy page.',
      blocks: [
        {
          type: 'p',
          text: 'We had a version of the profile writer that produced too many lines with no person in them. We asked for first person. On our measure of whether the output sounded like a person speaking, the change looked spectacular.',
        },
        {
          type: 'table',
          alignRight: true,
          headers: ['Measure', 'Earlier version', 'First-person version'],
          rows: [
            ['“Sounds like a person speaking”', '37%', '90%'],
            ['People opening with “I don’t buy…”', '1 of 49', '35 of 49'],
          ],
        },
        {
          type: 'p',
          text: 'The team liked it less.',
        },
        {
          type: 'p',
          text: 'Imagine scrolling past thirty-five people independently opening an argument with “I don’t buy…” We’d managed to give everybody a strong personal voice. Unfortunately, it was the same guy.',
        },
        {
          type: 'p',
          text: 'My read was that the score was picking up the pronoun more readily than the voice. We’d given the optimizer an incomplete definition of success and it had been incredibly effective at pursuing it.',
        },
        { type: 'h3', text: 'Could you put the names back?' },
        {
          type: 'p',
          text: 'One of my favorite tests hid the names, shuffled the perspectives and asked a judge to match each one to its person. We also asked how many distinct answers the page actually offered. The same advice told through three different lives is still one answer.',
        },
        {
          type: 'p',
          text: 'Earlier in the year, Valentin had led work on stylometry, comparing the little words someone habitually uses with the ones their Delphi used. That helped us study voice across a lot of text. Thirty words didn’t give us enough signal to score a Perspective that way.',
        },
        {
          type: 'p',
          text: 'The order I came to care about was grounding first, then a real take, then something only this person could say, then voice. Even genuine agreement had to be allowed. Inventing a disagreement would make a livelier page at the expense of the people on it.',
        },
        {
          type: 'p',
          text: 'In January we’d learned that a good answer could make a bad conversation. Now we’d learned that five individually good answers could make a lousy page.',
        },
      ],
      exhibit: {
        id: 'pronoun-experiment',
        kicker: 'Interactive Exhibit 05 · Metric Goodharting',
        title: 'Toggle the first-person prompt and feel why 90% looked worse than 37%',
      },
    },

    {
      id: 'ask-me-about-the-time',
      movement: 'perspectives',
      dateLabel: 'Fall — Dynamic profiles',
      shortLabel: 'Fall · Dynamic profiles',
      title: 'Ask me about the time…',
      lenses: ['product'],
      compoundedFrom: ['the-things-youve-actually-done', 'one-bot-with-five-names'],
      summary:
        'Reversed search into profiles: replaced dense résumé prose with “Ask me about” invitations and surfaced the ten most interesting perspectives from a person’s mind.',
      blocks: [
        {
          type: 'p',
          text: 'The most satisfying product ideas that year often started with a little reversal. We’d done all this work to figure out what somebody should be found for. Once you found them, what did you want to know about them?',
        },
        {
          type: 'p',
          text: 'We already had most of the raw material for the answer.',
        },
        {
          type: 'p',
          text: 'I owned Discover and profiles, including the path from visiting someone’s profile to talking to them. Working closely across product and design, I thought part of my job was to build working prototypes that made new paths available for us to choose from.',
        },
        { type: 'h3', text: 'Three ways I could tell you about my year' },
        {
          type: 'table',
          alignRight: false,
          headers: ['Format', 'What a visitor sees'],
          rows: [
            ['Résumé', 'Founding engineer at Delphi.'],
            ['Experience', 'I led a twelve-week rebuild of our product.'],
            ['Ask me about', 'Why I deleted Slack halfway through the rebuild.'],
          ],
        },
        {
          type: 'p',
          text: 'Our Experiences feature tried to tell stories about the important chapters in a life. I liked it. We’d gone to some trouble to get beyond job titles. But it still asked visitors to read a lot, figure out what was interesting and then come up with a question. We wanted more of the people interacting with a profile to actually start chatting.',
        },
        {
          type: 'p',
          text: '“Ask me about” made the next step obvious. It was shorter and left more room for a personal anecdote, including the kinds of things that would never belong on a résumé. We could also interview your mind for the ten most interesting perspectives we could surface on your page.',
        },
        {
          type: 'p',
          text: 'In one direction, we’d turned a question into a person. In the other, we’d turned a person into a question worth asking.',
        },
      ],
      exhibit: {
        id: 'three-ways-profile',
        kicker: 'Interactive Exhibit 06 · Profile Reversal',
        title: 'Flip one year between Résumé, Experience, and “Ask me about”',
      },
    },

    {
      id: 'a-network-of-ideas',
      movement: 'perspectives',
      dateLabel: 'December — A network of ideas',
      shortLabel: 'Dec · A network of ideas',
      title: 'A network of ideas',
      lenses: ['product'],
      compoundedFrom: ['ask-me-about-the-time', 'one-bot-with-five-names'],
      summary:
        'Turned search results and trending topics into a live feed of perspectives where anyone could follow a disagreement across people and add their own take.',
      blocks: [
        {
          type: 'p',
          text: 'You could come to my profile, find a perspective on rebuilding an entire product in twelve weeks and tap through to a CTO who thought it was a terrible idea.',
        },
        {
          type: 'p',
          text: 'I loved that possibility. We might never have worked together, followed each other or lived in the same city. We had a connection because we’d both had to make a consequential decision and come down on different sides of it.',
        },
        { type: 'h3', text: 'A search result became a place to go' },
        {
          type: 'p',
          text: 'Discover started with cards suggesting interesting searches. We could prepare the results in advance. We added trending topics, using Google Trends to find questions people cared about and generating perspectives from relevant minds. We built a feed. On any perspective you could find other people with a similar take, a different angle or a reason to push back.',
        },
        {
          type: 'p',
          text: 'Then you could add your own. Maybe your entire contribution was a deeply held conviction that pecan ice cream is fucking trash, backed up by one very specific childhood memory. Suddenly we knew something about you that your professional profile was never going to tell us.',
        },
        {
          type: 'p',
          text: 'A contribution could train your mind and become a reason for someone else to find you. We had a way to generate an interesting first page before a community had even shown up to write it — turning what started as a single search bar into a browsable network of ideas.',
        },
      ],
    },

    {
      id: 'give-the-agent-a-hill-to-climb',
      movement: 'agents',
      dateLabel: 'October to December — Automated experiments',
      shortLabel: 'Oct–Dec · Automated eval loops',
      title: 'Give the agent a hill to climb',
      lenses: ['systems'],
      compoundedFrom: ['when-somebody-else-built-on-it', 'we-measured-the-pronoun'],
      summary:
        'Stopped hand-tuning prompts and gave coding agents frozen data, unreachable scorers, 3x noise baselines, and strict validation guardrails so they could iterate sequentially against codified evals.',
      blocks: [
        {
          type: 'p',
          text: 'In October I wrote down a rule we kept coming back to: “Don’t write the prompts. Define what great looks like. Codify into eval. And give the agent the environment it needs to iterate towards higher evals.”',
        },
        {
          type: 'p',
          text: 'The optimizer was an ordinary coding agent. I built the place it worked. We froze the data, kept the scorer, judge and test cases out of reach, and recorded the changes and their results. We used Weco to see the experiment tree. Our agent ran the loop.',
        },
        { type: 'h3', text: 'How the method worked by December' },
        {
          type: 'p',
          text: 'The brief named the objective, the production constraints and what had to stay fixed. In the version we turned into a reusable skill, we ran the baseline three times and treated the spread as a rough estimate of noise. We also ran variants that changed nothing. Luck was a surprisingly competitive baseline.',
        },
        {
          type: 'p',
          text: 'The agent read the worst failures, wrote down one hypothesis, made one edit and scored it. Test cases could run in parallel. Experiments usually ran in sequence because one failure suggested the next hypothesis. The ledger kept each variant’s parent, result and reason for keeping or reverting it. We could return to an earlier branch when a line of inquiry dried up.',
        },
        {
          type: 'p',
          text: 'The search harness had particularly strict rules. Beat the noise on training cases, improve on separate validation cases, protect the guardrails and keep known-good results. Otherwise revert. A style win couldn’t pay for a grounding failure. We checked model judges against human decisions and used a different model family for judging where appropriate.',
        },
        {
          type: 'p',
          text: 'The later skill stopped at the budget or after three fruitless steps. In one search effort all ten variants we tried were rejected. It was time to go read actual searches again.',
        },
        {
          type: 'p',
          text: 'I still chose the objective, set the spend, read the output and decided what belonged in a pull request. The easiest way up the hill is to move the hill.',
        },
      ],
      exhibit: {
        id: 'hill-climber',
        kicker: 'Interactive Exhibit 07 · Automated Experiment Loop',
        title: 'Inspect the frozen harness, noise band, and keep/revert ledger',
      },
    },

    {
      id: 'the-factory-is-for-the-agents',
      movement: 'agents',
      dateLabel: 'Throughout the year — Engineering practice',
      shortLabel: '2026 · The agent factory',
      title: 'The factory is for the agents',
      lenses: ['systems', 'leadership'],
      compoundedFrom: ['the-old-code-knew-what-to-build', 'give-the-agent-a-hill-to-climb'],
      summary:
        'Kept knowledge portable in files alongside code (AGENTS.md, skills, tests, setup scripts) so any agent or teammate could run the same checks — taking the Experiences writer from v21 to v35.',
      blocks: [
        {
          type: 'p',
          text: 'I kept wondering whether anyone would want to work in a software factory. I wouldn’t want a job where someone handed me a procession of identical tasks and measured how many I could get through.',
        },
        {
          type: 'p',
          text: 'But I’d love to design a car. I’d also love to design the factory that could build that car reliably a million times. There’s an enormous amount of creativity in figuring out what the machinery should do, what can go wrong and how to tell when it has.',
        },
        {
          type: 'p',
          text: 'In the spring I wrote, “The factory is the product, and the factory is for the agents, not for us.”',
        },
        { type: 'h3', text: 'File over app' },
        {
          type: 'p',
          text: 'Our choice of coding agent kept changing. The knowledge we accumulated had to travel. We kept instructions in AGENTS.md, skills, READMEs, setup scripts and tests alongside the code. Infisical helped us provision secrets. We wanted a cloud environment, a teammate’s machine and my laptop to be able to run the same checks. It made onboarding easier for people, too.',
        },
        {
          type: 'p',
          text: 'We explored running our own sandboxes. In practice we often used Devin or Cursor to receive a task and provision an environment. I wanted to own what we knew about Delphi. I was delighted to let somebody else get very good at starting a computer.',
        },
        { type: 'h3', text: 'Where the two projects met' },
        {
          type: 'p',
          text: 'In the rebuild, agents worked from a specification and tests told them how close they’d come. In prompt optimization, the evaluation did much of both jobs. By November we’d taken the Experiences writer from version 21 to 35. An experiment could change a prompt, a model, the reasoning budget or the number of calls. For site speed the score could come from Lighthouse.',
        },
        {
          type: 'p',
          text: 'I could switch the agent. I could change the objective. The work we’d put into making our own system understandable and testable came with us.',
        },
      ],
    },

    {
      id: 'who-writes-the-first-prompt',
      movement: 'agents',
      dateLabel: 'Production — The morning pull requests',
      shortLabel: 'Production · Morning PRs',
      title: 'Who writes the first prompt?',
      lenses: ['systems'],
      compoundedFrom: ['i-wanted-to-replay-the-complaint', 'the-factory-is-for-the-agents'],
      summary:
        'Connected Polylane telemetry webhooks into cloud coding agents — waking up to tested bug-fix PRs (like an illegal OCR character silently choking onboarding) before a single customer complained.',
      blocks: [
        {
          type: 'p',
          text: 'I’d wake up to a handful of bug-fix pull requests. Here’s the issue we found. Here’s the production impact. Here’s a proposed fix and how we tested it. I hadn’t asked anybody to investigate those bugs.',
        },
        {
          type: 'p',
          text: 'One of them started with a few characters in the text we got back from optical character recognition. Somebody would upload material to train their mind. The database couldn’t accept some of the extracted text. The event processor retried an operation that was going to fail every time. Work backed up. Part of onboarding had seriously degraded and we didn’t know it.',
        },
        {
          type: 'p',
          text: 'That’s a long way from an illegal character in a log to the experience of someone trying Delphi for the first time.',
        },
        { type: 'h3', text: 'Where we bought and where we built' },
        {
          type: 'p',
          text: 'We used Polylane, an on-call agent built by a friend, to watch production telemetry and send findings through a webhook. The cloud agent tools could receive that event. Our work was to give Polylane a useful signal and give the coding agent enough context to investigate, reproduce a failure, propose a change and run the checks. We fixed the OCR issue and tested it end to end.',
        },
        {
          type: 'p',
          text: 'The most exciting part was realizing that an engineer, a scheduled job or a webhook could all initiate work in the same environment. The output I saw in the morning was a proposed change. People still had to decide what was safe to ship.',
        },
        {
          type: 'p',
          text: 'The same traces I’d worked on so I could read them in January were now legible to another system.',
        },
        {
          type: 'p',
          text: 'I started wondering how far we could take that. What if an agent could review sessions, find where a visitor got frustrated, form a hypothesis and propose an experiment against a product goal? We’d built pieces of that process. I’m still interested in how much of the whole thing we should delegate.',
        },
        {
          type: 'p',
          text: 'A year that started with me trying to understand a customer complaint had ended with a system that could start work before the customer complained.',
        },
      ],
    },

    {
      id: 'what-i-meant-in-january',
      movement: 'reflection',
      dateLabel: 'Looking back',
      shortLabel: 'Dec · What compounded',
      title: 'What I meant in January',
      lenses: ['leadership', 'systems', 'product'],
      compoundedFrom: [
        'i-wanted-to-replay-the-complaint',
        'eight-days-without-slack',
        'we-measured-the-pronoun',
        'who-writes-the-first-prompt',
      ],
      summary:
        'In January, Argus told me whether my change was better. By December, the agent was making the changes, and my job was defining “better.”',
      blocks: [
        {
          type: 'p',
          text: 'I wish I could bring the guy from that January all-hands forward to December and show him a few things.',
        },
        {
          type: 'p',
          text: 'I’d show him Sarosh plugging a red-teaming agent into the little tool I’d built to replay a complaint. I’d show him what happened to a search result when we put it on a profile, then let somebody disagree with it. I’d show him the pull requests waiting for me in the morning.',
        },
        {
          type: 'p',
          text: 'I’d probably make him read thirty-five people saying “I don’t buy…” first. He’d get a kick out of that.',
        },
        {
          type: 'p',
          text: 'I’d tell him there would be a week when the whole engineering team was working on the biggest bet I’d ever asked them to make, and I’d be with my family with Slack deleted. And when I got back they’d have made a lot of good decisions without me.',
        },
        {
          type: 'p',
          text: 'That last one would have been hard for him to believe.',
        },
        {
          type: 'quote',
          text: 'In January, Argus told me whether my change was better. By the end of the year, the agent was making the changes, and my job was defining “better.”',
        },
        {
          type: 'p',
          text: 'I’m still learning how to do that job. Sometimes you want an agent to go away, investigate a failure and come back with a tested pull request. Sometimes the whole value of the experience is staying in the conversation and doing the thinking yourself. Building software that knows the difference is what keeps me hooked.',
        },
        {
          type: 'p',
          text: 'I know what we built this year. I know what we made possible for one another. That was what I wanted in January, and we went so much further than I knew to ask for. And goddamn, I’m proud of it.',
        },
      ],
      exhibit: {
        id: 'compounding-graph',
        kicker: 'Interactive Exhibit 08 · The Compounding Map',
        title: 'Click any piece of 2026 to trace what it unlocked downstream',
      },
    },
  ],
}
