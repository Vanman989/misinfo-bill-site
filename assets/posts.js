/* ============ Honest Politics NZ, social posts ============
   One entry per post. lines = the big text on the image ([text, size at
   1080px wide, colour]); sub = two small lines under the rule;
   short = caption for X, Bluesky, Threads, TikTok; long = caption for
   Instagram, Facebook, LinkedIn. Every claim matches /assets/data.js. */
const C = { paper:'#13161B', flame:'#D2541F', amber:'#A86B12', green:'#1E7A55', muted:'#857F72' };  // 'paper' is the main text colour on the light card
const TAGS = ['#NZPol', '#NZPolitics', '#TaxFairness', '#CapitalGainsTax', '#HonestPolitics'];

const POSTS = [
  { id:'labour', title:'Labour over wealth',
    lines:[['We value', 150, C.paper], ['labour', 150, C.flame], ['over wealth.', 150, C.paper]],
    sub:['Money earned is money taxed.', 'Working or owning, the same rules.'],
    short:'We value labour over wealth. Money earned is money taxed, whether you earned it working or owning.',
    long:'We value labour over wealth.\n\nMost New Zealanders get ahead by working, and the tax system should reward that. Right now a dollar of wages is taxed from the first cent, while a dollar made from a rising house price or a share sale mostly isn’t.\n\nWe’d tax all of it the same way, and use the money to bring the tax on work down.' },

  { id:'earned', title:'Money earned is money taxed',
    lines:[['Money', 160, C.paper], ['earned is', 160, C.paper], ['money taxed.', 160, C.amber]],
    sub:['A gain on a house or shares is income,', 'just like your wages.'],
    short:'Money earned is money taxed. A gain on a house or shares is income, just like your wages. We’d tax every gain at your normal rate and use it to cut the tax on work.',
    long:'Money earned is money taxed.\n\nSell a rental, shares, a business or a farm for more than you paid, and that gain is income. Today most of it is never taxed, while your wages are taxed before you even see them.\n\nOur plan: every capital gain spread over the years you owned it and taxed at your normal rate. The money goes to lower tax on work, free GP visits and lifting family incomes.' },

  { id:'twice', title:'Myth: taxing the same dollar twice',
    lines:[['“It’s taxing', 118, C.muted], ['the same', 118, C.muted], ['dollar twice.”', 118, C.muted], ['No.', 150, C.flame]],
    sub:['It taxes the new dollar', 'the old one made.'],
    short:'“A capital gains tax taxes the same dollar twice.” No. Buy a rental for $600k with taxed money, sell for $900k. The $600k is never taxed again. The $300k gain has never been taxed at all.',
    long:'Myth: “A capital gains tax taxes the same dollar twice.”\n\nNo. It taxes the new dollar the old one made.\n\nSay you buy a rental for $600,000 with money you already paid tax on, and sell it for $900,000. The $600,000 is never taxed again. The $300,000 gain is new money that has never been taxed at all.\n\nYour wages get taxed the moment you earn them. A gain is earnings too.' },

  { id:'rate', title:'8.9% vs 22%',
    lines:[['8.9%', 330, C.amber], ['is the tax rate of', 64, C.paper], ['NZ’s 311 wealthiest families.', 64, C.paper]],
    sub:['A nurse on $80k pays 22%.', 'IRD study, 2023'],
    short:'NZ’s 311 wealthiest families pay 8.9% tax on everything they make. A nurse on $80k pays 22%. (IRD, 2023)',
    long:'NZ’s 311 wealthiest families pay an effective tax rate of 8.9% on everything they make. A nurse on $80,000 pays 22%.\n\nWhy? 80% of those families’ income is capital gains, and New Zealand mostly doesn’t tax them.\n\nSource: Inland Revenue’s High-Wealth Individuals study, 2023.' },

  { id:'2073', title:'$2,073 for the median earner',
    lines:[['$2,073', 300, C.green], ['back for the median', 64, C.paper], ['earner, every year.', 64, C.paper]],
    sub:['First $12,000 tax-free, wider brackets,', 'paid for by taxing every gain.'],
    short:'$2,073 back for the median earner, every year. First $12,000 of income tax-free and wider middle brackets, paid for by taxing every capital gain like wages.',
    long:'$2,073 back for the median earner, every year.\n\nUnder our plan nobody pays income tax on their first $12,000, and the middle brackets are wider. Everyone earning over $12,000 keeps at least $1,260 more. Someone on $20,000 goes from paying 12% of their income in tax to under 6%.\n\nIt’s paid for by taxing every capital gain like wages, homes included. Try your own numbers on our site.' },

  { id:'houses', title:'$370B of untaxed gains',
    lines:[['$370B', 300, C.amber], ['NZ houses gained', 64, C.paper], ['in value in 2021.', 64, C.paper]],
    sub:['More than every wage and profit combined.', 'Tax on most of it: $0.'],
    short:'In 2021 NZ houses gained $370B in value. That’s more than every wage, salary and business profit in the country ($268B). Tax on most of it: $0.',
    long:'In 2021, New Zealand’s houses gained $370 billion in value.\n\nEvery wage, salary and business profit in the country combined came to $268 billion.\n\nTax on most of those gains: $0. (2021 was a boom year, and these are paper gains. But the point stands: the biggest money in NZ is made by owning, and it’s the money we don’t tax.)' },

  { id:'ai', title:'When AI takes the jobs',
    lines:[['When AI takes', 130, C.paper], ['the jobs, who', 130, C.paper], ['pays for the', 130, C.paper], ['hospital?', 130, C.flame]],
    sub:['51% of all tax is income tax on people.', 'Tax every kind of income, not just work.'],
    short:'When AI takes the jobs, who pays for the hospital? 51% of NZ’s tax is income tax on people. The IMF says taxes on capital income should be strengthened. We agree.',
    long:'When AI takes the jobs, who pays for the hospital?\n\n51% of New Zealand’s tax comes from income tax on people. The IMF says about 60% of jobs in rich countries are exposed to AI, and that taxes on capital income “should be strengthened” as income shifts from workers to owners.\n\nMoney earned is money taxed, whether a person or a machine did the work.' },

  { id:'trickle', title:'Myth: it trickles down',
    lines:[['“It trickles', 140, C.muted], ['down.”', 140, C.muted], ['It doesn’t.', 140, C.flame]],
    sub:['18 countries, 50 years of tax cuts for the rich:', 'no significant effect on growth or jobs.'],
    short:'“Tax cuts at the top trickle down.” A study of 18 rich countries over 50 years found they raised inequality and had no significant effect on growth or jobs.',
    long:'Myth: “Cut taxes at the top and it trickles down.”\n\nA London School of Economics study of 18 rich countries from 1965 to 2015 found major tax cuts for the rich raised inequality and had no significant effect on economic growth or unemployment.\n\nIt doesn’t trickle down. It stays up.' },

  { id:'1950', title:'76.5% in 1950',
    lines:[['76.5%', 300, C.green], ['NZ’s top tax rate', 64, C.paper], ['in 1950.', 64, C.paper]],
    sub:['NZ was one of the five', 'richest countries on Earth.'],
    short:'In 1950 NZ’s top tax rate was 76.5%, and New Zealand was one of the five richest countries on Earth. Taxing wealth built the state houses, hospitals and dams.',
    long:'In 1950 New Zealand’s top tax rate was 76.5%.\n\nAnd New Zealand was one of the five richest countries on Earth. Taxing wealth built the state houses, the free hospitals and the hydro dams.\n\nMany things drove that ranking. But a high top rate clearly didn’t stop it.' },

  { id:'richlist', title:'Rich List 24×',
    lines:[['24×', 330, C.amber], ['Rich List growth', 64, C.paper], ['since 1986.', 64, C.paper]],
    sub:['Average pay: about 4×.', 'Who did the work?'],
    short:'Since 1986 NZ’s Rich List grew 24 times over, from $5.3B to $129B. Average pay grew about 4 times. Who did the work?',
    long:'Since 1986, New Zealand’s Rich List has grown 24 times over: from $5.3 billion to $129 billion.\n\nThe average pay packet grew about 4 times, barely a third more after inflation.\n\nWe value labour over wealth. The tax system should too.' },

  { id:'family', title:'The rise of the family',
    lines:[['A home.', 150, C.paper], ['A doctor.', 150, C.paper], ['Time with', 150, C.paper], ['your kids.', 150, C.flame]],
    sub:['The rise of the family.', 'That is what a good economy is for.'],
    short:'A home. A doctor when you need one. Time with your kids. That’s what a good economy is for.',
    long:'A home you can afford. A doctor when you need one. Time with your kids.\n\nThat is what a good economy is for.\n\nOur plan: let cities build homes, three free GP visits a year, and family incomes lifted like the 2018 package that cut child poverty, paid for by taxing wealth like work.' },

  { id:'bigtech', title:'Google’s $4.4M tax bill',
    lines:[['$1.139B in.', 170, C.paper], ['$4.4M tax.', 170, C.flame], ['Google New Zealand,', 64, C.paper], ['2024.', 64, C.paper]],
    sub:['Over $1B left as a service fee', 'to its own company in Singapore.'],
    short:'Google NZ took in $1.139 billion in 2024. Over $1 billion went to Singapore as a service fee. Tax paid here: $4.4 million. (RNZ, 2025)',
    long:'Google New Zealand took in $1.139 billion in 2024.\n\nOver $1 billion of it went to Google’s own company in Singapore as a “service fee”. Tax paid in New Zealand: $4.4 million.\n\nThat is legal today. We would keep the company tax rate where it is and tax those fees at 5% before they leave.\n\nSource: company accounts reported by RNZ, September 2025.' },

  { id:'hearing', url:'/record/#process', title:'38 laws, no public hearing',
    lines:[['38 laws', 200, C.flame], ['passed with no', 104, C.paper], ['public hearing.', 104, C.paper]],
    sub:['The most since at least 1987.', 'Source: RNZ and Newsroom, 2026'],
    short:'38 laws were passed this term with no public hearing, the most since at least 1987. Last term it was 29. A law that changes your life should ask you first. (RNZ, Newsroom, 2026)',
    long:'38 laws were passed from 2023 to 2026 with no public hearing. That is the most since at least 1987.\n\nLabour’s last term skipped it 29 times, so this isn’t about one side.\n\nA law that changes your life should ask you first. Our Have Your Say Bill would give every new law a public hearing, unless three-quarters of MPs agree it’s a real emergency.\n\nSources: RNZ, September 2026. Newsroom, April 2026.' },

  { id:'enrol', url:'/bills/#vote', title:'110,000 enrolled on election day',
    lines:[['110,000', 210, C.flame], ['people enrolled on', 84, C.paper], ['election day in 2023.', 84, C.paper]],
    sub:['Now enrolment closes 13 days before.', 'Source: Electoral Commission'],
    short:'110,000 people enrolled on election day in 2023. Now enrolment closes 13 days before. We’d open it again, right up to and on the day. (Electoral Commission)',
    long:'110,000 people enrolled on election day in 2023.\n\nNow enrolment closes 13 days before. The government says that makes the count faster. Its own Attorney-General found it appears to breach the Bill of Rights.\n\nOur Every Vote Counts Bill would let you enrol right up to and on election day.\n\nSources: Electoral Commission, 2023. Attorney-General’s report, 2025.' },

  { id:'bill', title:'Our first bill',
    lines:[['Lie under oath:', 108, C.paper], ['prison.', 108, C.flame], ['Lie to voters?', 108, C.paper], ['No offence.', 108, C.flame]],
    sub:['Our first bill changes that.', 'honestpoliticsnz.pages.dev/bill'],
    short:'Lie under oath and you can go to prison. Lie to your boss and you can be sacked. Lie to voters as an MP? No offence. Our first bill changes that.',
    long:'Lie under oath and you can go to prison. Lie to your boss and you can be sacked.\n\nKnowingly lie to voters as an MP? No specific offence.\n\nOur first bill, the Political Integrity (Misinformation Accountability) Bill, changes that, with a 48-hour window to correct the record and genuine opinions protected. Read it on our site.' }
];
