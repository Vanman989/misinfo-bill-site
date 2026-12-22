/* ============================================================
   Track record: what governments said, set beside what happened.
   Checked 22 December 2026. House rules for this page:
   1. A claim is only called false when a fact-checker, court or official
      body ruled it false. We never write "lied": that needs proof they knew.
   2. Every line has a source, and the government's own reason where we
      found one.
   3. The last Labour government gets the same test.
   ============================================================ */
(function(){
'use strict';
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function links(list){ return list.map(function(s){ return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + '</a>'; }).join(' · '); }

var S = {
  committee:['RNZ, bills that skipped select committee (Sept 2026)', 'https://www.rnz.co.nz/news/politics/1479683/pity-the-committee-48-meeting-days-55-laws'],
  newsroomU:['Newsroom, record for skipping select committee (April 2026)', 'https://newsroom.co.nz/2026/04/16/govt-sets-new-record-for-bills-skipping-select-committee/'],
  tinz:['Transparency International NZ, faster is not better (2026)', 'https://www.transparency.org.nz/blog/faster-is-not-better'],
  debate:['Newsroom, fact-checking the leaders’ debate (Oct 2026)', 'https://newsroom.co.nz/2026/10/15/fact-checking-the-leaders-debate-after-luxon-and-hipkins-said-they-never-lie/']
};

/* ---------- 1. said, and what happened ---------- */
var SAID = [
  { tag:'Nobody can show it', said:'Families would be up to $250 a fortnight better off.', who:'National, 2023 election',
    did:'In May 2025 the government could not say how many families, if any, got the full amount. No more than 249 households could have by then.',
    reply:'Nicola Willis said $250 was an example and people got what the policy set out. Christopher Luxon apologised in 2023 for leaving out the words “up to”.',
    src:[['NZ Herald, who got the full amount (2025)', 'https://www.nzherald.co.nz/nz/politics/government-not-geared-up-to-know-how-many-people-if-any-received-252-tax-promise/ANCPEAMSABGZHMSMI5ETCOSKHQ/'], ['NZ Herald, Luxon apologises (2023)', 'https://nzherald.co.nz/nz/politics/election-2023-christopher-luxon-apologises-for-tax-policy-inaccuracies-immediately-repeats-error/54WUSFDZDZGT5EMN6GVZYOFBXA']] },
  { tag:'Rated false', said:'Labour created “three years of recession”.', who:'Christopher Luxon, January 2025',
    did:'AAP FactCheck rated it false. The economy had shrunk at times, but there was no unbroken three-year recession.', reply:'We found no correction.',
    src:[['AAP FactCheck', 'https://www.aap.com.au/factcheck/new-zealand-pm-luxon-wrong-about-three-year-recession/']] },
  { tag:'Rated false', said:'The minimum wage has “more or less” kept up with inflation.', who:'Christopher Luxon, October 2026 debate',
    did:'Newsroom rated it false. The minimum wage went up 2%, 1.5% and 1.9% while prices went up 4.7%, 2.2% and 3.1%.', reply:'We found no correction from Christopher Luxon.',
    src:[S.debate] },
  { tag:'Rated false', said:'On ending late enrolment: “I think we were right to take the advice from the Auditor-General’s 2023 review.”', who:'Christopher Luxon, November 2026',
    did:'AAP FactCheck rated it false. The review did not advise changing the enrolment rules.', reply:'We found no correction.',
    src:[['AAP FactCheck', 'https://www.aap.com.au/factcheck/luxons-claim-on-electoral-law-change-is-false/']] },
  { tag:'Missed', said:'500 more police within two years.', who:'Coalition promise, due November 2025',
    did:'Missed. A year after the deadline they were still 75 short, and it is now expected in 2027.', reply:'Police point to people leaving. The 10,636 constables in November 2026 were a record number.',
    src:[['NZ Herald, 500 police target (2026)', 'https://www.nzherald.co.nz/nz/politics/govt-unlikely-to-hit-its-500-new-police-target-this-year/PKF5BJ62G5FW5LAOAX5WQMUAAM/']] },
  { tag:'Police figures differ', said:'“The Target continues to be met” on violent crime.', who:'Government targets report, March 2026 quarter',
    did:'That result comes from a survey, and the report itself says the margins of error are high. Police figures don’t show the same fall. Assaults reported to police rose 2% in the year to September 2025, and violence in public places is no lower.', reply:'The survey also counts crime that is never reported to police, and it shows fewer victims than in 2023.',
    src:[['DPMC, target 4 (2026)', 'https://www.dpmc.govt.nz/sites/default/files/2026-06/gt-factsheet-target-4-mar26.pdf'], ['NZ Herald, police and survey figures compared (2026)', 'https://www.nzherald.co.nz/nz/politics/why-violent-crime-is-up-7-and-down-21-derek-cheng/premium/I2UAM645QNA2JA3AN53UGLWHEU/'], ['Newsroom, police figures (2026)', 'https://newsroom.co.nz/2026/11/04/govt-tough-on-crime-but-quiet-on-family-violence-say-justice-advocates/']] },
  { tag:'Late and partly', said:'We will fund 13 named cancer treatments.', who:'National, August 2023',
    did:'None were in the first Budget. A month later Pharmac got $604 million, with up to 7 of the 13 at first. By February 2025, 10 of the 13 were funded or proposed.', reply:'The rest were to be replaced by drugs as good or better, and the money covers up to 54 medicines.',
    src:[['The Spinoff, timeline of the promise (2024)', 'https://thespinoff.co.nz/politics/05-06-2024/the-full-timeline-of-nationals-broken-cancer-drugs-promise'], ['RNZ, $604m for Pharmac (2024)', 'https://www.rnz.co.nz/news/politics/520419/cancer-drugs-promise-government-confirms-600m-extra-for-pharmac'], ['NZ Herald, 10 of 13 (2025)', 'https://www.nzherald.co.nz/bay-of-plenty-times/news/whakatane-liver-cancer-patient-welcomes-new-pharmac-funding-for-life-extending-drugs/AWMCPRXZ6BAEFHPWPMUESGOBQA/']] }
];

/* ---------- 2. laws made without a public hearing ---------- */
var SKIPPED = [['2008 to 2011', 24, 'National'], ['2011 to 2014', 11, 'National'], ['2014 to 2017', 16, 'National'], ['2017 to 2020', 18, 'Labour'], ['2020 to 2023', 29, 'Labour'], ['2023 to 2026', 38, 'National']];

/* ---------- 2b. passed with most submissions against ----------
   pc = % of submissions (or of people who wrote in) against. */
var AGAINST = [
  { n:'Regulatory Standards Act', pc:98.7, how:'Checks laws against a set list of principles, with a board to judge them.', count:'159,000 submissions', when:'Passed November 2025', reply:'David Seymour said many people who wrote in had been misled about it.',
    src:[['Te Ao Māori News, the count (2025)', 'https://www.teaonews.co.nz/2025/10/15/select-committee-backs-contentious-regulatory-standards-bill-despite-overwhelming-opposition/'], ['RNZ, the final vote (2025)', 'https://www.rnz.co.nz/news/top/578793/controversial-regulatory-standards-bill-passes-third-reading']] },
  { n:'Move-on orders', pc:98, how:'Lets police order people who are begging or sleeping rough to move on.', count:'More than 98% against, 1% for', when:'Passed under urgency, September 2026', reply:'Paul Goldsmith said “A move-on order is not a criminal charge.” Under-18s were taken out after the hearing.',
    src:[['RNZ, the final vote (2026)', 'https://www.rnz.co.nz/news/politics/1451355/controversial-move-on-orders-pass-third-reading-under-urgency'], ['NZ Herald, the committee report (2026)', 'https://www.nzherald.co.nz/nz/politics/mps-suggest-government-weaken-move-on-orders-in-just-released-select-committee-report/7LHHJGTH35DR5PPXMMRSGY6ZDM/']] },
  { n:'Fast-track changes', pc:95, how:'Changed the fast-track law a year after it was made.', count:'2,518 submissions', when:'Passed under urgency, December 2025', reply:'It was meant to help new supermarkets compete. The government backed down on some of the changes before it passed.',
    src:[['RNZ, 95% opposed (2025)', 'https://www.rnz.co.nz/news/top/580921/95-percent-of-fast-track-amendment-bill-submitters-opposed-to-changes'], ['RNZ, the final vote (2025)', 'https://www.rnz.co.nz/news/top/581500/fast-track-amendment-passes-under-urgency-backtracks-on-controversial-proposals']] },
  { n:'Ending the oil and gas ban', pc:94.48, how:'Lifted the ban on new oil and gas exploration.', count:'5,524 submissions, counted by the Green Party in the committee’s report', when:'Passed July 2025', reply:'Energy security and jobs.',
    src:[['Select committee report (2024)', 'https://selectcommittees.parliament.nz/view/SelectCommitteeReport/de4d797f-16d0-4429-104d-08dcf94925e1'], ['NZ Petroleum and Minerals, now law (2025)', 'https://www.nzpam.govt.nz/about/news/crown-minerals-amendment-act-2025-now-law']] },
  { n:'Fast-track Approvals Act', pc:86, how:'Takes big projects around the normal consent rules.', count:'25,017 submissions', when:'Passed December 2024', reply:'Needed for growth, housing and energy. After the hearing, the final say moved from ministers to expert panels.',
    src:[['Allen + Clarke, who counted them for the environment ministry', 'https://allenandclarke.com/au/resource-hub/what-25000-new-zealanders-said-about-the-fast-track-approvals-bill'], ['RNZ, the final vote (2024)', 'https://www.rnz.co.nz/news/top/536961/fast-track-bill-passes-into-law-amid-protest']] },
  { n:'Voting law changes', pc:80.2, how:'Closed enrolment 13 days before election day, and took the vote from anyone sentenced to prison.', count:'2,738 submissions', when:'Passed December 2025', reply:'Faster counting and more certainty.',
    src:[['RNZ, the count (2025)', 'https://www.rnz.co.nz/news/political/580237/justice-committee-recommends-passing-electoral-amendment-bill-with-some-amendments'], ['RNZ, the final vote (2025)', 'https://www.rnz.co.nz/news/political/582069/electoral-amendment-bill-passes-its-third-reading-in-parliament']] },
  { n:'English Language Act', pc:65, label:'Near ⅔', how:'Made English an official language.', count:'1,601 submissions, almost two-thirds against', when:'Passed July 2026', reply:'The committee’s chair rejected claims it would undermine te reo Māori or sign language.',
    src:[['RNZ, the count (2026)', 'https://www.rnz.co.nz/news/politics/633090/english-language-bill-no-changes-suggested-by-justice-select-committee'], ['ODT / RNZ, the final vote (2026)', 'https://www.odt.co.nz/news/national/english-to-become-nzs-third-official-language-dkz3dnlq']] },
  { n:'Section 7AA repeal, Oranga Tamariki', pc:60.9, how:'Removed Oranga Tamariki’s legal duty to put the Treaty’s principles into practice.', count:'3,748 submissions', when:'Passed April 2025', reply:'Karen Chhour said it was “to remove any confusion for people on the ground making decisions”.',
    src:[['Vine, the count (2025)', 'https://vine.org.nz/news/oranga-tamariki-updates-repeal-of-section-7aa-consultation-on-long-term-insights-briefing-and-report-on-oversights-system'], ['RNZ, the final vote (2025)', 'https://www.rnz.co.nz/news/top/557101/bill-unbinding-treaty-principles-oranga-tamariki-passes-final-reading']] }
];

/* ---------- 3. before and after: dir = 1 better, -1 worse, 0 mixed ---------- */
var NUMBERS = [
  { m:'Unemployment', a:'4.0%', ad:'Dec 2023', b:'5.7%', bd:'Sept 2026', dir:-1, note:'174,000 people, the highest rate since 2015. A rise was already forecast before the 2023 election.', src:['NZ Herald / Stats NZ', 'https://www.nzherald.co.nz/business/economy/employment/unemployment-rate-rises-to-57-population-of-hamilton-out-of-work/PIJWWWQSK5DG3JKM6MRWCU25ZI/'] },
  { m:'First surplus', a:'2026/27', ad:'forecast in 2023', b:'2028/29', bd:'forecast in Sept 2026', dir:-1, note:'The new forecast uses a measure that leaves out ACC. Counting ACC, it is still 2028/29.', src:['Westpac on the 2026 pre-election update', 'https://assets.dam.westpac.co.nz/is/content/wnzl/dist/all-of-bank/economic-reports/economic-data/Economic-Data_290926-PREFU_bulletin_29Sep26.pdf'], src2:['1News on the 2023 update', 'https://www.1news.co.nz/2023/09/12/prefu-government-books-opened-ahead-of-election/'] },
  { m:'People sleeping rough in Auckland', a:'426', ad:'Sept 2024', b:'940', bd:'Sept 2025', dir:-1, note:'People known to outreach providers, not a full count.', src:['RNZ', 'https://www.rnz.co.nz/news/national/581923/homelessness-in-auckland-more-than-doubles-to-940-people-in-year-to-september-survey'] },
  { m:'Public patients’ procedures done in private hospitals', a:'30,539', ad:'2024/25', b:'46,906', bd:'2025/26', dir:-1, label:'Up 54%', note:'Health NZ pays and private hospitals do the work. A briefing to its board said comparing prices is “not enough to assess value for public investment”.', src:['NZ Doctor (2026)', 'https://www.nzdoctor.co.nz/article/news/private-hospital-outsourcing-surges-54-cent-growth-set-slow'], src2:['NZ Herald, the board briefing (2026)', 'https://www.nzherald.co.nz/nz/health-nz-unsure-if-private-surgery-outsourcing-offers-value-for-money/premium/PY3LNBGYKNEZ7CQBWPDJW4PTK4/'] },
  { m:'New beds planned for Nelson Hospital', a:'93', ad:'earlier design', b:'41', bd:'new plan, 2025', dir:-1, label:'Cut', note:'Bigger intensive care, theatres and radiology were dropped too. Health NZ said new modelling showed lower demand.', src:['Health NZ briefing (2025)', 'https://static.info.content.health.nz/docs/publications/HNZ00076452-Briefing-Nelson-Hospital-Redevelopment-Scope-Change.pdf'] },
  { m:'Violence in public places, recorded by police', a:'26,038', ad:'target baseline', b:'26,275', bd:'year to June 2026', dir:-1, label:'No better', note:'The goal is a 15% cut by 2028.', src:['Newsroom, police figures (2026)', 'https://newsroom.co.nz/2026/11/04/govt-tough-on-crime-but-quiet-on-family-violence-say-justice-advocates/'] }
];

/* ---------- 4. what changed for you ---------- */
var CHANGED = [
  { t:'Your vote', rows:[
    ['You can no longer enrol on election day. Enrolment closes 13 days before. In 2023, 110,000 people enrolled on the day. The government’s own Attorney-General found it appears to breach the Bill of Rights.', 'Faster counting and more certainty.', [['Electoral Commission, 2023 results', 'https://elections.nz/media-and-news/2023/official-results-for-the-2023-general-election'], ['Ministry of Justice, law changes', 'https://www.justice.govt.nz/about/news-and-media/news/electoral-law-changes/'], ['Attorney-General’s report (2025)', 'https://www.justice.govt.nz/assets/Documents/Publications/25072025-Electoral-Amendment-Bill.pdf']]],
    ['Anyone sentenced to prison for an offence since 20 December 2025 loses their vote, however short the sentence.', '', [['Corrections, voting in prison', 'https://www.corrections.govt.nz/our_work/in_prison/being_in_prison/voting_in_prison']]],
    ['149 projects were picked for a fast track around normal consent rules. Donors linked to fast-track projects have given political parties over $1 million since 2022, almost 90% of it to National and NZ First.', 'Being on the list does not guarantee consent, and decisions move to another minister when there is a conflict.', [['RNZ, the project list (2024)', 'https://www.rnz.co.nz/news/politics/536285/fast-track-projects-speaker-rules-no-private-benefit-in-list'], ['RNZ, donations (2026)', 'https://www.rnz.co.nz/news/politics/596301/1m-in-political-donations-from-entities-linked-to-fast-track-applications-revealed']]] ] },
  { t:'Your pay', rows:[
    ['Pay equity law was rewritten in two days with no public hearing, stopping 33 claims and saving the government $12.8 billion over four years. In 2026 the High Court found it discriminated against women. The Crown has appealed.', 'The old system was flawed and too loose about what counts as discrimination.', [['RNZ, claims stopped (2025)', 'https://www.rnz.co.nz/news/political/560069/government-halts-all-pay-equity-claims-makes-it-harder-to-lodge-new-ones'], ['1News, the saving (2025)', 'https://www.1news.co.nz/2025/05/22/trade-offs-and-choices-finance-minister-on-128b-pay-equity-saving/'], ['ODT, High Court ruling (2026)', 'https://www.odt.co.nz/news/national/scrapping-pay-equity-breached-womens-rights-high-court-rules-j7239at9'], ['Newswire, the appeal (2026)', 'https://newswire.co.nz/2026/12/crown-law-appeals-pay-equity-ruling-bill-of-rights-new-zealand/']]],
    ['Fair Pay Agreements were repealed under urgency.', 'They forced one group’s views on every worker and business in an industry.', [['RNZ (2023)', 'https://www.rnz.co.nz/news/political/504707/parliament-repeals-fair-pay-agreements']]],
    ['The law making Inland Revenue report on how fair the tax system is was repealed under urgency, in the government’s first month.', 'The extra reports used up Inland Revenue’s time.', [['RNZ (2023)', 'https://www.rnz.co.nz/news/political/505073/government-to-repeal-taxation-principles-reporting-act-under-urgency']]] ] },
  { t:'Your home', rows:[
    ['Landlords got their mortgage interest tax break back: $2.9 billion over four years.', 'It restores the rule from before 2021 and takes pressure off rents.', [['Treasury, official information response (2025)', 'https://www.treasury.govt.nz/sites/default/files/2025-10/oia-20250580.pdf']]],
    ['Landlords can end a rolling tenancy with 90 days’ notice and no reason.', '', [['Tenancy Services (2025)', 'https://www.tenancy.govt.nz/about-tenancy-services/news/changes-to-tenancy-terminations-now-in-force/']]],
    ['Kāinga Ora stopped 212 projects that would have built 3,479 homes. Another 254 projects went ahead.', 'They cost too much or were in the wrong places.', [['RNZ (2025)', 'https://www.rnz.co.nz/news/top/564594/kainga-ora-halts-hundreds-of-housing-developments-sells-vacant-land']]],
    ['The First Home Grant was scrapped.', 'The money went to 1,500 social homes.', [['RNZ (2024)', 'https://www.rnz.co.nz/news/political/517499/government-confirms-first-home-grants-to-be-scrapped']]] ] },
  { t:'Your health', rows:[
    ['In March 2026 Treasury warned of a “significant structural funding gap” at Health NZ, and said it “cannot cover the costs of its existing activity”. Hospitals had already been asked to find $510 million in savings.', 'Health funding is the highest it has been in dollars, and the savings were not meant to cut clinical staff.', [['Treasury, Health NZ’s budget (2026)', 'https://budget.govt.nz/information-release/2026/pdf/b26-t2026-411-5297822.pdf'], ['RNZ, $510m savings (2025)', 'https://www.rnz.co.nz/news/health/582339/hospitals-asked-to-save-510-million-despite-538-million-going-unspent'], ['Beehive, health funding (2026)', 'https://www.beehive.govt.nz/release/record-health-funding-patients-centre']]],
    ['Health NZ was told to sign private hospitals up for about three years, then move to about ten. Its own memo warned that going too fast risked losing surgeons to private hospitals, training fewer junior doctors, and longer waits for complex cases like cancer surgery. The minister’s office blanked out about half of that memo.', 'Simeon Brown: “I make no apology for outsourcing procedures so that we can reduce the wait lists.” The memo saw no reason to delay while fixes were put in place.', [['RNZ, 10-year contracts (2025)', 'https://www.rnz.co.nz/news/politics/564316/health-nz-told-to-give-private-hospitals-10-year-outsourcing-contracts'], ['RNZ, the blanked-out warnings (2025)', 'https://www.rnz.co.nz/news/health/560910/warnings-about-serious-risks-in-surgery-outsourcing-blanked-out-by-simeon-brown-s-office']]],
    ['Three private hospital groups got contracts for bone and joint surgery worth $298 million over six years, if renewed after the first three.', '', [['NZ Herald (2026)', 'https://www.nzherald.co.nz/business/companies/healthcare/health-nz-signs-300m-six-year-private-hospital-contracts-to-treat-orthopaedic-backlog/premium/QN5MGDSDIBDSHORWAVARGRFQ5U/']]],
    ['Only 323 of the 722 new nurses who applied in the middle of 2025 got a hospital job.', 'The rest go into a talent pool. About 84% found work in each of the two years before.', [['RNZ (2025)', 'https://www.rnz.co.nz/news/health/568036/nursing-students-graduates-say-they-are-being-failed-by-health-nz']]],
    ['The law to end smoking for the next generation was repealed under urgency, and the tax on heated tobacco was halved.', 'It helps smokers switch. Daily smoking has kept falling, to 5.9%.', [['RNZ, the repeal (2024)', 'https://www.rnz.co.nz/news/political/510439/smokefree-generation-law-scrapped-by-coalition-government'], ['RNZ, heated tobacco (2024)', 'https://www.rnz.co.nz/news/top/529387/most-benefit-of-government-s-tobacco-tax-cuts-will-go-to-tobacco-company-philip-morris-officials-told-casey-costello'], ['Health survey 2025/26', 'https://www.nationaltribune.com.au/daily-smoking-continues-to-decline-latest-health-survey-shows/']]],
    ['The $5 prescription charge came back for people aged 14 to 64 without a Community Services Card.', 'Free scripts for everyone were untargeted, and the money would go to cancer drugs.', [['1News (2024)', 'https://www.1news.co.nz/2024/05/30/budget-2024-5-prescription-fee-back-in-weeks-with-some-exceptions/']]],
    ['School lunches were cut to $3 a meal. In 2025 about half met nutrition standards, rising to 75% by term 4.', 'It cost about $130 million less, and the minister called the Auditor-General’s report “process over outcomes”.', [['RNZ, Auditor-General (2026)', 'https://www.rnz.co.nz/news/politics/643601/auditor-general-issues-warning-over-government-s-school-lunch-scheme']]],
    ['The new Dunedin Hospital was cut from 410 beds to 351, and from 26 operating theatres to 22.', 'It could have cost $3 billion, and it can grow to 404 beds and 24 theatres later.', [['RNZ, the new plan (2025)', 'https://www.rnz.co.nz/news/national/540498/watch-dunedin-to-get-scaled-back-hospital-health-minister-simeon-brown-confirms'], ['RNZ (2026)', 'https://www.rnz.co.nz/news/political/588852/new-dunedin-hospital-s-approved-budget-higher-than-government-claimed']]] ] },
  { t:'Māori and the Treaty', rows:[
    ['The Treaty Principles Bill drew 295,670 written submissions, 90% against. It was voted down 112 to 11.', 'Only ACT voted for it. National had agreed to support it only as far as select committee.', [['RNZ, submissions', 'https://www.rnz.co.nz/news/politics/572677/parliament-s-workload-squeezing-out-committees'], ['1News, the vote (2025)', 'https://www.1news.co.nz/2025/04/10/treaty-principles-bill-voted-down-amid-fiery-mp-debate']]],
    ['The Waitangi Tribunal found that plans to weaken Treaty clauses in 18 laws breach the Treaty, and so did cutting te reo in the public service.', '', [['Tribunal, 18 laws (2026)', 'https://waitangitribunal.govt.nz/en/news/new-tribunal-releases-report-on-the-governments-proposed-repeal-or-downgrading-of-treatytiriti-provisions-in-18-statutesnews-page'], ['Tribunal, te reo (2025)', 'https://waitangitribunal.govt.nz/en/news/tribunal-releases-report-on-te-reo-in-the-public-sector']]],
    ['Councils were made to hold polls on their Māori wards: 24 voted to remove them and 18 to keep them.', 'Communities should decide.', [['RNZ (2025)', 'https://www.rnz.co.nz/news/political/576556/final-results-confirm-axeing-of-more-than-half-of-maori-wards']]] ] },
  { t:'Climate and big projects', rows:[
    ['The 2050 methane target was cut from 24 to 47% down to 14 to 24%, and all the Climate Change Commission’s advice to strengthen the 2050 targets was rejected.', 'Tougher targets would cost the economy and food production.', [['ODT / RNZ (2025)', 'https://www.odt.co.nz/news/national/bill-halving-methane-reduction-targets-passes-rnz'], ['RNZ, Commission advice (2025)', 'https://www.rnz.co.nz/news/national/580824/government-rejects-all-of-climate-change-commission-s-emissions-target-recommendations']]],
    ['The ban on new oil and gas exploration was lifted.', 'Energy security and jobs.', [['NZ Petroleum and Minerals (2025)', 'https://www.nzpam.govt.nz/about/news/crown-minerals-amendment-act-2025-now-law']]],
    ['Cancelling the iReX ferries took the bill for that project to $671 million.', 'Treasury had warned the cost of ferries and ports was ballooning.', [['1News (2025)', 'https://www.1news.co.nz/2025/08/15/how-much-it-cost-to-cancel-irex-ferry-contract-671-million/']]] ] },
  { t:'Following the rules', rows:[
    ['The Ombudsman found Casey Costello’s handling of information requests on tobacco “unreasonable and contrary to law”.', 'Casey Costello accepted the finding and apologised.', [['Ombudsman (2024)', 'https://www.ombudsman.parliament.nz/resources/requests-information-about-smokefree-legislation']]],
    ['Shane Jones’s trip to Canada cost $63,000. $33,000 had been approved.', 'A booking error, approved afterwards.', [['ODT (2026)', 'https://www.odt.co.nz/news/national/significant-errors-willis-criticises-jones-over-30k-travel-blowout-tq5z753u']]],
    ['The High Court ruled the limits on puberty blockers unlawful.', 'A cautious approach, because the evidence is weak.', [['The Spinoff (2026)', 'https://thespinoff.co.nz/politics/22-10-2026/high-court-overturns-puberty-blocker-restrictions']]] ] }
];

/* ---------- 5. the same test for Labour, 2017 to 2023 ---------- */
var LABOUR = [
  { tag:'Missed', said:'KiwiBuild: 100,000 homes in 10 years.', who:'Labour, 2017', did:'The target was dropped in 2019 with 258 built. By December 2023 the total was 2,229.',
    src:[['RNZ, target dropped (2019)', 'https://www.rnz.co.nz/news/top/398097/kiwibuild-reset-government-drops-100-000-home-target-adds-400m-fund'], ['Wikipedia, citing the housing ministry', 'https://en.wikipedia.org/wiki/KiwiBuild']] },
  { tag:'Missed', said:'Light rail to Mt Roskill within four years.', who:'Labour, 2017', did:'Never built. The next government cancelled it in January 2024.',
    src:[['RNZ (2024)', 'https://www.rnz.co.nz/news/national/506674/national-led-government-officially-cancels-auckland-light-rail-plans']] },
  { tag:'Partly met', said:'Cut child poverty.', who:'Labour, 2017', did:'Children in low-income homes fell from 16.5% in 2018 to 12.6% in 2025. Children going without basics did not improve: 14.3% in 2025. Both span two governments, and Stats NZ will correct the 2025 figures in February 2027.',
    src:[['Stats NZ (2026)', 'https://www.stats.govt.nz/information-releases/child-poverty-statistics-year-ended-june-2025/']] },
  { tag:'Misled the House', said:'A wrong answer to Parliament, corrected late.', who:'Jan Tinetti, 2023', did:'The Privileges Committee found a high degree of negligence, but not contempt. Jan Tinetti apologised.',
    src:[['RNZ (2023)', 'https://www.rnz.co.nz/news/political/492852/jan-tinetti-made-error-of-judgement-that-misled-Parliament-privileges-committee-finds']] },
  { tag:'Withdrawn', said:'“National’s tax plan cuts free public transport for disabled Kiwis.”', who:'Labour, September 2023', did:'False. The people it meant were never eligible for free public transport. Labour took the ad down.',
    src:[['RNZ (2023)', 'https://www.rnz.co.nz/news/election-2023/497492/labour-removes-false-advertising-over-public-transport-for-disabled-people']] },
  { tag:'Reversed', said:'A Three Waters clause that a later Parliament would need 60% to undo.', who:'Greens’ amendment, backed by Labour, 2022', did:'Passed under urgency against legal advice. Labour called it a mistake and removed it.',
    src:[['RNZ (2022)', 'https://www.rnz.co.nz/news/political/480046/three-waters-government-announces-it-will-remove-entrenchment-clause-from-legislation'], ['RNZ, how it passed (2022)', 'https://www.rnz.co.nz/news/political/480002/questions-remain-over-how-three-waters-anti-privatisation-clause-got-past-ministers']] }
];

/* ---------- 6. next to us ---------- */
var US = [
  ['38 laws with no public hearing', 'Every law gets a public hearing, unless it is a true emergency', '/bills/#say'],
  ['Claims with no source, and no penalty', 'MPs show their source and answer for knowingly lying to you', '/bill/'],
  ['Enrolment closed before election day', 'Enrol right up to and on election day', '/bills/#vote'],
  ['A $2.9 billion tax break for landlords', 'Every gain taxed like wages, and lower tax on work', '/plan/'],
  ['The $5 prescription charge brought back', 'Free prescriptions, dental and three GP visits a year', '/plan/#families'],
  ['The tax fairness report scrapped', 'A yearly report on who pays what, big companies included', '/bills/#who']
];

/* ---------- draw ---------- */
function saidCard(x){
  return '<article class="rcCard"><div class="rcSaid"><small>They said</small><p>' + esc(x.said) + '</p><span>' + esc(x.who) + '</span></div>' +
    '<div class="rcDid"><small>What happened</small><b class="rcTag">' + esc(x.tag) + '</b><p>' + esc(x.did) + '</p>' + (x.reply ? '<p class="rcReply"><b>Their side:</b> ' + esc(x.reply) + '</p>' : '') +
    '<p class="src">' + links(x.src) + '</p></div></article>';
}
$('rcSaid').innerHTML = SAID.map(saidCard).join('');
$('rcLabour').innerHTML = LABOUR.map(saidCard).join('');

$('rcBars').innerHTML = SKIPPED.map(function(r, i){
  var last = i === SKIPPED.length - 1;
  return '<div class="rcBar' + (last ? ' now' : '') + '"><span>' + r[0] + '<small>' + r[2] + '-led</small></span><div><i style="width:' + (r[1] / 38 * 100).toFixed(1) + '%"></i></div><b>' + r[1] + '</b></div>';
}).join('');
$('rcBarSrc').innerHTML = links([S.committee, S.newsroomU, S.tinz]) + '. Counts to 20 September 2026.';

$('rcAgainst').innerHTML = AGAINST.map(function(r){
  return '<div class="rcAgRow"><h3>' + esc(r.n) + '</h3><p class="rcAgHow">' + esc(r.how) + '</p>' +
    '<div class="rcAgBar"><div><i style="width:' + r.pc + '%"></i></div><b>' + esc(r.label || Math.round(r.pc) + '%') + '<small> against</small></b></div>' +
    '<p>' + esc(r.count) + '. ' + esc(r.when) + '.</p><p class="rcReply"><b>Their side:</b> ' + esc(r.reply) + '</p><p class="src">' + links(r.src) + '</p></div>';
}).join('');

var DIR = { '1':['up', 'Better'], '0':['mid', 'Mixed'], '-1':['down', 'Worse'] };
$('rcNums').innerHTML = NUMBERS.map(function(n){
  var d = DIR[String(n.dir)];
  return '<article class="rcNum ' + d[0] + '"><div class="rcNumTop"><h3>' + esc(n.m) + '</h3><span>' + esc(n.label || d[1]) + '</span></div>' +
    '<div class="rcPair"><div><b>' + esc(n.a) + '</b><small>' + esc(n.ad) + '</small></div><i aria-hidden="true">→</i><div><b>' + esc(n.b) + '</b><small>' + esc(n.bd) + '</small></div></div>' +
    '<p>' + esc(n.note) + '</p><p class="src">' + links(n.src2 ? [n.src, n.src2] : [n.src]) + '</p></article>';
}).join('');

$('rcChanged').innerHTML = CHANGED.map(function(g, i){
  return '<details class="rcGroup"' + (i < 1 ? ' open' : '') + '><summary><h3>' + esc(g.t) + '</h3><small>' + g.rows.length + ' changes</small></summary><ul>' + g.rows.map(function(r){
    return '<li><p>' + esc(r[0]) + '</p>' + (r[1] ? '<p class="rcReply"><b>Their side:</b> ' + esc(r[1]) + '</p>' : '') + '<p class="src">' + links(r[2]) + '</p></li>';
  }).join('') + '</ul></details>';
}).join('');

$('rcUs').innerHTML = '<div class="rcUsRow rcUsHead"><span>What they did</span><span>What we would do</span></div>' + US.map(function(r){
  return '<a class="rcUsRow" href="' + r[2] + '"><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + ' →</b></a>';
}).join('');
})();
