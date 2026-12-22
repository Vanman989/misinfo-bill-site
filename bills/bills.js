/* ============================================================
   Our bills, in plain words. Checked 22 December 2026.
   Order on every bill: what they did, what it means for you, what our
   bill does, what it costs, the case against, then the draft clauses.
   ============================================================ */
(function(){
'use strict';
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

var LIST = [
  { id:'say', name:'Have Your Say Bill', line:'No new law without a public hearing.',
    did:'Passed 38 laws without sending them to a public hearing. No Parliament since at least 1987 has skipped it more.',
    you:'A law can change your pay or your rights in two days, and nobody has to ask you.',
    fix:['Every new law gets a public hearing.', 'You get at least six weeks to have your say.', 'It can only be skipped in a real emergency, if three-quarters of all MPs agree.', 'An emergency law runs out after 12 months.'],
    cost:'Very little: more hearing time in Parliament.',
    against:'Governments sometimes need to move fast, and a later Parliament could repeal this. From the new term, Parliament’s own rules also make an MP ask before skipping the hearing, and say why.',
    draft:['After its first reading, every Bill must be sent to a select committee.', 'The committee must invite public submissions and allow at least six weeks for them.', 'The House may shorten or skip this only if the Bill responds to an emergency, the reasons are published, and at least three-quarters of all members vote for it.', 'An Act passed under clause 3 expires 12 months after it starts, unless Parliament passes it again with a public hearing.', 'A Bill that only changes a tax or duty rate on Budget night may take effect at once, but must still go to a select committee afterwards.', 'Parliament’s Standing Orders are to be changed to match this Act.'],
    src:[['RNZ, laws that skipped the hearing (2026)', 'https://www.rnz.co.nz/news/politics/1479683/pity-the-committee-48-meeting-days-55-laws'], ['Newsroom, the record since 1987 (2026)', 'https://newsroom.co.nz/2026/04/16/govt-sets-new-record-for-bills-skipping-select-committee/'], ['Transparency International NZ, the new rules (2026)', 'https://www.transparency.org.nz/blog/parliaments-rulebook-review-urgency-submissions-and-scrutiny']] },

  { id:'pay', name:'Equal Pay Bill', line:'Put the 33 cancelled pay claims back on the table.',
    did:'Rewrote the pay equity law in two days with no public hearing, and stopped 33 claims. The High Court has since found the change discriminated against women. The Crown has appealed.',
    you:'If your job is done mostly by women and paid less because of it, that is now much harder to put right.',
    fix:['The 33 claims pick up where they stopped.', 'The old test for making a claim comes back.', 'You can compare your pay with similar work in other industries again.'],
    cost:'A lot. The government booked $12.8 billion of savings over four years from the change, about $3.2 billion a year. This is not in our costings yet, and what the plan has left over would not cover it.',
    against:'The government says the old law was too loose about what counts as discrimination, and that the cost was growing too fast.',
    draft:['The changes made by the Equal Pay Amendment Act 2025 are repealed.', 'Every claim stopped by that Act is restored to the point it had reached.', 'Time lost because of that Act does not count against any person making a claim.', 'A claim may be made for work where at least 60% of workers are, or were, women.', 'Work may be compared with work of similar value in any industry.', 'Any settlement reached before this Act starts stays in force.'],
    src:[['RNZ, 33 claims stopped (2025)', 'https://www.rnz.co.nz/news/political/560069/government-halts-all-pay-equity-claims-makes-it-harder-to-lodge-new-ones'], ['1News, $12.8 billion (2025)', 'https://www.1news.co.nz/2025/05/22/trade-offs-and-choices-finance-minister-on-128b-pay-equity-saving/'], ['ODT, High Court ruling (2026)', 'https://www.odt.co.nz/news/national/scrapping-pay-equity-breached-womens-rights-high-court-rules-j7239at9'], ['Newswire, the appeal (2026)', 'https://newswire.co.nz/2026/12/crown-law-appeals-pay-equity-ruling-bill-of-rights-new-zealand/'], ['DLA Piper, what changed (2025)', 'https://knowledge.dlapiper.com/dlapiperknowledge/globalemploymentlatestdevelopments/2025/equal-pay-amendment-act-nz']] },

  { id:'vote', name:'Every Vote Counts Bill', line:'Enrol right up to election day, and have it count.',
    did:'Closed enrolment 13 days before election day, took the vote from anyone sentenced to prison, and let parties keep donors’ names private up to $6,000 instead of $5,000. The government’s own Attorney-General found the first two appear to breach the Bill of Rights.',
    you:'Leave enrolling until election week and your vote won’t count. In 2023, 110,000 people enrolled on election day itself.',
    fix:['Enrol and vote on the same day, up to and on election day.', 'People serving under three years can vote again, as they could from 2020.', 'Parties name every donor who gives more than $5,000.'],
    cost:'Extra election staff. We have not costed it yet.',
    against:'Enrolling on the day means more special votes and a slower final count.',
    draft:['A person who can enrol may do so at any time up to the close of voting on election day.', 'A vote cast by a person who enrols that day must be counted if the person was entitled to vote.', 'A person in prison may vote unless they are serving three years or more.', 'A party must name every person who gives it more than $5,000 in a year.', 'The Electoral Commission must be funded to count the extra votes on time.'],
    src:[['Ministry of Justice, the changes', 'https://www.justice.govt.nz/about/news-and-media/news/electoral-law-changes/'], ['Attorney-General’s report (2025)', 'https://www.justice.govt.nz/assets/Documents/Publications/25072025-Electoral-Amendment-Bill.pdf'], ['Electoral Commission, 2023 results', 'https://elections.nz/media-and-news/2023/official-results-for-the-2023-general-election']] },

  { id:'who', name:'Who Pays What Bill', line:'A yearly report on who pays tax, and who doesn’t.',
    did:'Scrapped, under urgency, the law that made Inland Revenue report on how fair the tax system is.',
    you:'You can’t see whether the wealthiest families and the biggest companies pay their share. You just see your payslip.',
    fix:['Inland Revenue reports every year on who pays what, from low wages to the wealthiest families.', 'Big multinationals publish what they earn and what they pay in New Zealand.', 'The report goes to Parliament and on the web, in plain words.'],
    cost:'Inland Revenue staff time. We have not costed it yet.',
    against:'Officials looked at making multinationals publish and decided the costs outweighed the benefits, partly because the figures are commercially sensitive.',
    draft:['Inland Revenue must publish a report each year showing the tax paid, as a share of all income including gains, by people at each level of income and wealth.', 'No report may identify a person.', 'A multinational group with worldwide income over a set amount must publish, each year, its New Zealand income, the fees it pays to its own companies overseas, its profit and its tax.', 'A company that does not publish pays a penalty for each day it is late.', 'The Minister must table the report in Parliament within 10 sitting days.'],
    src:[['RNZ, reporting law repealed (2023)', 'https://www.rnz.co.nz/news/political/505073/government-to-repeal-taxation-principles-reporting-act-under-urgency'], ['Inland Revenue, advice on public reporting (released 2026)', 'https://www.ird.govt.nz/-/media/project/ir/home/documents/oia-responses/april-2026/2026-04-14-copies-of-advice-on-taxation-of-embedded-royalties-2017-to-2025.pdf']] },

  { id:'favours', name:'No Favours Bill', line:'Ministers don’t pick projects their donors profit from.',
    did:'Ministers approved 149 projects for a fast track around the normal consent rules. Donors linked to fast-track projects have given political parties over $1 million since 2022.',
    you:'Today a donation to a minister’s own campaign counts as a conflict. A donation to the minister’s party doesn’t. You are left guessing.',
    fix:['An independent panel picks the projects, not ministers.', 'Every applicant lists their political donations, and the list is public.', 'A minister whose party took the money steps out of the decision.'],
    cost:'Pay for a small panel. We have not costed it yet.',
    against:'It would be slower. The Auditor-General found the system for handling ministers’ conflicts was sound, but said conflicts should be declared earlier and reported more fully. Expert panels already decide the final consent.',
    draft:['Only an independent panel may choose which projects can use the fast track.', 'An applicant must declare every political donation made in the past five years by the applicant, its directors and its major owners.', 'Declarations must be published before any decision is made.', 'A minister must take no part in a decision if the applicant gave to the minister or to the minister’s party in that time.', 'A decision made in breach of clause 4 may be set aside by a court.'],
    src:[['RNZ, the 149 projects (2024)', 'https://www.rnz.co.nz/news/politics/536285/fast-track-projects-speaker-rules-no-private-benefit-in-list'], ['RNZ, the donations (2026)', 'https://www.rnz.co.nz/news/politics/596301/1m-in-political-donations-from-entities-linked-to-fast-track-applications-revealed'], ['Auditor-General, managing conflicts (2025)', 'https://ao.parliament.nz/2025/fast-track-conflicts/docs/fast-track-conflicts.pdf']] }
];

$('blJump').innerHTML = LIST.map(function(b){ return '<a href="#' + b.id + '"><b>' + esc(b.name) + '</b><span>' + esc(b.line) + '</span></a>'; }).join('');

$('blList').innerHTML = LIST.map(function(b, i){
  return '<article class="blBill" id="' + b.id + '"><header><small>Bill ' + (i + 2) + '</small><h2>' + esc(b.name) + '</h2><p>' + esc(b.line) + '</p></header>' +
    '<div class="blSteps"><div class="blDid"><h3>What they did</h3><p>' + esc(b.did) + '</p></div>' +
    '<div class="blYou"><h3>What it means for you</h3><p>' + esc(b.you) + '</p></div>' +
    '<div class="blFix"><h3>What our bill does</h3><ul>' + b.fix.map(function(f){ return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div></div>' +
    '<dl class="blSides"><div><dt>What it costs</dt><dd>' + esc(b.cost) + '</dd></div><div><dt>The case against</dt><dd>' + esc(b.against) + '</dd></div></dl>' +
    '<details class="blDraft"><summary>Read the draft clauses</summary><ol>' + b.draft.map(function(c){ return '<li>' + esc(c) + '</li>'; }).join('') + '</ol></details>' +
    '<p class="src">' + b.src.map(function(s){ return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + '</a>'; }).join(' · ') + '</p></article>';
}).join('');

/* the cards are drawn after the page opens, so go to the linked one now */
var at = location.hash && document.getElementById(location.hash.slice(1));
function go(){ if (at) at.scrollIntoView({ behavior:'instant' }); }
go(); window.addEventListener('load', go);
})();
