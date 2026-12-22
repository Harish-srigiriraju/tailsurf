# Habit formation after missed days, streak design, flexible goals and fresh-start timing

Evidence strength key: **[Strong]** = randomized field experiment or large replicated dataset; **[Moderate]** = randomized lab/online experiments, or one field study; **[Weak]** = secondary coverage only, observational, hypothetical scenarios, or industry A/B test without full methods; **[No evidence found]** = popular advice I found no empirical basis for.

Context for the report writer: the target user is a perfectionist who slips (doom-scrolling and the like), tells himself he is lazy or stupid, and waits for big dates (New Year, his birthday Jan 21) to restart. Each section below ends with app-design implications in the Inferences.

---

## 1. Do missed days break habit formation? (Lally 2010, later reviews, the "21 days" myth)

### Takeaway
One missed day does not meaningfully derail habit formation. What kills a habit is being inconsistent over and over. Habits take about two months at the median, with huge individual variation (4 to 335 days), so "21 days" is a myth and any fixed day count shown in the app is misleading.

### Cited Findings
- **Lally et al. 2010 (Eur J Soc Psychol), design:** 96 participants (mean age 27) each picked one new daily health behaviour in a consistent context and did it for 84 days. They self-reported automaticity with items from the Self-Report Habit Index (Verplanken & Orbell 2003). [Moderate: single cohort, self-report, no control] — [BPS Research Digest](https://bps.org.uk/research-digest/how-form-habit); [UCL news](https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit)
- **Time to reach automaticity:** the median time to peak automaticity was 66 days, ranging from 18 days to a predicted 254 days. The 254 figure was extrapolated, not observed. The 66-day average covers only participants whose data fit the model. — [BPS Research Digest](https://bps.org.uk/research-digest/how-form-habit)
- **Many people never got there:** after 84 days, about half the participants had not reached an automaticity score high enough to count as a habit. — [BPS Research Digest](https://bps.org.uk/research-digest/how-form-habit)
- **Missed opportunities:** missing one opportunity did not significantly affect the habit-formation process. People who were very inconsistent did not form habits, and repeated omissions had a cumulative harmful effect on the maximum automaticity they reached. — [BPS Research Digest](https://bps.org.uk/research-digest/how-form-habit); [UCL Behavioural Science & Health blog, "Busting the 21 days myth"](https://blogs.ucl.ac.uk/bsh/2012/06/29/busting-the-21-days-habit-formation-myth/.)
- **Singh, Murphy, Maher & Smith 2024 (Healthcare, MDPI), systematic review and meta-analysis:** 20 studies, 2,601 participants, most rated at high risk of bias. Four studies reported a median time to habit of 59–66 days and means of 106–154 days, with individual variation from 4 to 335 days. [Moderate for the range; the body of evidence is weak] — [PubMed](https://pubmed.ncbi.nlm.nih.gov/39685110/); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC11641623/); [ScienceDaily](https://www.sciencedaily.com/releases/2025/01/250124151347.htm)
- **The 21-day myth** comes from Maxwell Maltz's 1960 book *Psycho-Cybernetics*, based on his observations of surgical patients, not on trials. [No evidence found for 21 days] — [Singh et al. 2024 via PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11641623/); [UCL BSH blog](https://blogs.ucl.ac.uk/bsh/2012/06/29/busting-the-21-days-habit-formation-myth/.)
- **Flexible beats rigid routines in a large RCT:** Beshears, Lee, Milkman, Mislavsky & Wisdom (2021, Management Science 67(7):4139–4171) ran a field experiment with 2,508 Google employees. One group was paid for gym visits only inside a chosen daily 2-hour window ("routine"), another was paid for visits at any time ("flexible"), and a control group got no incentive. Routine incentives produced fewer gym visits than flexible ones, both during the intervention and after the incentives ended. Routine recipients also showed a bigger drop after the intervention, even in subgroups that exercised at similar rates during it. [Strong] — [INFORMS](https://pubsonline.informs.org/doi/fpi/10.1287/mnsc.2020.3706); [EconPapers](https://econpapers.repec.org/RePEc:inm:ormnsc:v:67:y:2021:i:7:p:4139-4171); [HBS Working Knowledge](https://www.library.hbs.edu/working-knowledge/unexpected-exercise-advice-for-the-super-busy-ditch-the-rigid-routine)

### Inferences
- A single miss is scientifically almost a non-event. The app should say so explicitly the day after a miss (for example, "One missed day doesn't measurably slow habit formation [Lally 2010]"). This directly counters "I'm lazy and stupid" thinking with a fact.
- What matters is frequency over a window, not an unbroken chain. Track a rolling consistency figure (for example, "24 of the last 30 days") or a total count as the main metric, rather than consecutive days alone.
- Don't show "habit forms in 21/66 days" countdowns. Use language like "most people need about 2–5 months, and the curve rises fastest early." Lally's automaticity curve is asymptotic, so early reps do the most work.
- The flexibility result (Beshears 2021) suggests a habit can be completed in several ways or at several times without "failing". Cue-based consistency still helps; just don't make the time window the pass/fail criterion.

### Gaps
- I could not access the Lally 2010 original paper to get the exact statistics on missed days. The claims above come from BPS and UCL secondary coverage.
- I did not verify Keller et al. 2021 or other replications on missed opportunities in this session.
- I did not retrieve Wendy Wood's work on context-dependent habits and friction (e.g., *Good Habits, Bad Habits*, 2019, and Wood & Neal 2007). Its claims about friction should be sourced separately before use.
- I found no study that quantifies how much automaticity is lost per missed day.

---

## 2. Streaks: what breaking one does to motivation, and what freeze, repair and amulet mechanics do

### Takeaway
Streaks motivate while they are intact. A broken streak lowers later engagement, and the more prominent the streak, the bigger the drop. The damage is larger when people blame themselves and smaller when the streak can be repaired. Duolingo's A/B tests show modest but real gains from building slack into streaks (freezes, a weekend pass, wagers).

### Cited Findings
- **Silverman & Barasch 2023, "On or Off Track: How (Broken) Streaks Affect Consumer Decisions," J. Consumer Research 49(6):1095–1117. Seven studies.** Highlighting intact streaks in behaviour logs raised later engagement compared with highlighting broken streaks. The negative effect was stronger when people blamed themselves for the break rather than outside factors, and weaker when they could repair the streak. [Moderate–Strong: multi-study, published in a top journal; full effect sizes not retrieved] — [CU Boulder summary](https://www.colorado.edu/business/faculty-research/2023/04/19/or-track-how-broken-streaks-affect-consumer-decisions); [UDel repository](https://udspace.udel.edu/items/42ce576b-8e1f-429a-8541-e29e48dbcfbb)
- **Broken streaks hurt regardless of length, and the harm fades over time:** coverage reports that the broken-streak effect holds whatever the streak length, that it fades over time, and that people can rebuild momentum through new behaviours. — [UDaily 2024](https://udel.edu/udaily/2024/march/power-of-streaks-motivation-jackie-silverman); [Psychology Today](https://www.psychologytoday.com/us/blog/ulterior-motives/202306/how-broken-streaks-sap-motivation)
- **Authors' practical advice:** making streaks more salient motivates people to protect an intact streak but magnifies the harm when it breaks. Silverman suggests apps not focus on broken streaks. Barasch says messaging about lapsed streaks typically fails, because people tend to drop off once a streak ends. [Expert opinion grounded in the studies] — [CU Boulder news](https://www.colorado.edu/business/news/2023/04/20/research-streaks-marketing-tech-barasch); [UDaily](https://udel.edu/udaily/2024/march/power-of-streaks-motivation-jackie-silverman)
- **Duolingo, Streak Freeze capacity:** letting learners equip up to two Freezes at once "increased the relative number of active learners on Duolingo every day by +0.38%." Duolingo cites the Penn/UCLA slack research (Sharif & Shu) as the reason. [Weak–Moderate: industry A/B test, full methods unpublished, very large N] — [Duolingo blog, 2022](https://blog.duolingo.com/how-duolingo-streak-builds-habit)
- **Duolingo, streak milestone animation:** increased the chance a brand-new learner was still active 7 days later by +1.7%. Learners who reach a 7-day streak are 3.6x more likely to complete their course. That second figure is correlational and selection-confounded. — [Duolingo blog](https://blog.duolingo.com/how-duolingo-streak-builds-habit)
- **Duolingo, Weekend Amulet (a planned break that skips weekends without losing the streak):** learners offered it were 4% more likely to return a week later and 5% less likely to lose their streak. Daily active users drop "as much as 5-10%" on weekends. [Weak–Moderate: industry A/B] — [Duolingo blog](https://blog.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals)
- **Duolingo, Streak Wager (commit to 7 more days, with currency at stake):** retention rose significantly at Day 1, 7 and 14, with Day 7 the largest at +14%. Duolingo also notes that learners who binge lessons are "much more likely to abandon the app." — [Duolingo blog](https://blog.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals)
- **Duolingo, separating the daily goal from the streak:** +3.3% Day-14 retention and +10.5% more daily learners on a 20+ day streak (relative changes; reported in search snippets of Duolingo's streak posts and not verified on the page itself). — [Duolingo "improving the streak"](https://blog.duolingo.com/improving-the-streak); [Lenny's Newsletter](https://www.lennysnewsletter.com/p/duolingo-streaks)
- **Duolingo on loss:** the company acknowledges that breaking a streak "can have the opposite effect" and feel demotivating. It gives no churn-after-loss data. — [Duolingo blog](https://blog.duolingo.com/how-duolingo-streak-builds-habit)

### Inferences
- **Self-blame is the amplifier**, and this user self-blames heavily. Design the miss screen to lower attributions to character: name situational causes ("tired? phone in reach? schedule changed?") and treat the miss as a solvable design problem, not a verdict. This follows Silverman & Barasch's attribution moderator.
- **Repairability reduces the damage.** Offer a time-limited repair (for example, doing the tiny version within 24–48h restores the streak). Also pre-load 1–2 "reserve" days that work like a freeze. Both mechanisms have published support (repair in Silverman & Barasch; freezes in Duolingo's tests and Sharif & Shu).
- **Never lead with the broken number.** After a break, hide "Streak: 0" and the dead streak. Lead with things that never reset: total reps, the best streak (kept as a trophy), and rolling consistency ("you showed up 24 of the last 30 days").
- **Planned rest days** (an amulet-style pass) should be built into the schedule rather than treated as failures.
- Effect sizes from industry tests are small per feature (0.4–4%) but compound across millions of users. Don't promise users dramatic effects from any single mechanic.

### Gaps
- I did not retrieve the effect sizes for each of Silverman & Barasch's seven studies.
- Duolingo has published no churn curve for users who lose a streak versus users who keep one, and no data on streak repair or "earn back". Industry claims about these mechanics are unverified.
- I did not retrieve Kivetz, Urminsky & Zheng 2006 on the goal-gradient effect (coffee-card illusion of progress). It is well known but was not verified this session.

---

## 3. Flexible vs. rigid goals: emergency reserves, range goals, tiny habits

### Takeaway
Goals with a small, costly-to-use slack ("emergency reserve" skip days) are preferred by people and lead to better persistence and more rebounds after a miss than either easy or hard rigid goals. High-low range goals ("2–4") increase re-engagement. Rigid routines form weaker habits than flexible ones.

### Cited Findings
- **Sharif & Shu 2017, "The Benefits of Emergency Reserves," J. Marketing Research 54(3).** A moderately challenging goal with an emergency reserve outperformed both an easy goal and a hard goal. [Moderate–Strong] — [UCLA Anderson Review](https://anderson-review.ucla.edu/emergency-reserves/); [EconBiz record](https://www.econbiz.de/Record/the-benefits-of-emergency-reserves-greater-preference-and-persistence-for-goals-that-have-slack-with-a-cost-sharif-marissa/10011697492)
  - **Preference (n=100, diet points):** 46% chose the reserve plan (30 points plus 2 emergency points), 29% the easy plan (32 points) and 25% the hard plan (30 points). — [UCLA Anderson Review](https://anderson-review.ucla.edu/emergency-reserves/)
  - **Preference (n=200, word-search):** the reserve plan beat the hard plan 72% to 28% and beat the easy plan by about two-thirds. It tied with the range-easy plan, and the range-hard plan beat the reserve 66%. — [UCLA Anderson Review](https://anderson-review.ucla.edu/emergency-reserves/)
  - **Persistence (n=601):** the reserve group found the most differences in a second spot-the-difference game. — [UCLA Anderson Review](https://anderson-review.ucla.edu/emergency-reserves/)
  - **Month-long step-count field study (more than 270 students and staff, goal set at 120% of baseline):** conditions were Easy (5 days/week), Hard (7 days/week), Reserve-Weekly (7 days with 2 skips/week, no rollover) and Reserve-Monthly (8 skips/month). The reserve groups reached their goals up to 40% more often than easy or hard and logged more steps. **Rebound after a missed day: Reserve-Weekly 55%, Reserve-Monthly 47%, Easy 44%, Hard 37%.** [Moderate: field study, modest N] — [UCLA Anderson Review](https://anderson-review.ucla.edu/emergency-reserves/)
  - **Mechanism:** people try to save their reserves rather than spend them, and this improves performance. — [Knowledge at Wharton podcast](https://knowledge.wharton.upenn.edu/podcast/knowledge-at-wharton-podcast/emergency-reserve-can-help-us-reach-goals/)
- **Sharif & Shu, "Nudging persistence after failure through emergency reserves," OBHDP (in press 2019; vol. 163, 2021, pp. 17–29).** In a word-search study (n≈1,200), participants with a reserve who were set up to fail a subgoal completed almost the same number of additional games as those set up to succeed. The authors read this as the reserve turning failure into a sense of progress. They frame the work as an antidote to the "what-the-hell" effect, in which failing to inhibit a behaviour leads people to abandon the goal entirely. [Moderate] — [UCLA Anderson Review](https://anderson-review.ucla.edu/emergency-reserves/); [OBHDP PDF](https://anderson-review.ucla.edu/wp-content/uploads/2021/03/Sharif-Shu_EmergencyReserveFailure_OBHDP2019.pdf); [RePEc OBHDP listing](https://econpapers.repec.org/RePEc:eee:jobhdp:v:163:y:2021:i:c:p:17-29). (The step-count study and the n≈1,200 study are described on the UCLA page, but the page does not say which paper each one belongs to.)
- **Scott & Nowlis 2013, "The Effect of Goal Specificity on Consumer Goal Reengagement," J. Consumer Research (Oct 2013).** High-low range goals ("lose 2–4 lb this week") produced higher re-enrolment in a weight-loss program than single-number goals ("lose 3 lb"), even though average weight loss was the same. The proposed mechanism is feelings of accomplishment, driven by the low end being attainable and the high end being challenging. Scott warns that a low end that is too easy is as demotivating as an impossible high one. [Moderate; I saw only secondary coverage] — [Medical Daily](https://www.medicaldaily.com/ambitious-flexible-high-low-range-goals-make-weight-loss-easier-246918); [Brightsurf press release](https://www.brightsurf.com/news/LNMW2JM1/why-is-it-easier-to-lose-2-4-pounds-rather-than-3-pounds.html)
- **Flexible vs. routinized incentives:** see Beshears et al. 2021 in Section 1. Flexibility in *when* produced stronger lasting habits. [Strong] — [INFORMS](https://pubsonline.informs.org/doi/fpi/10.1287/mnsc.2020.3706)

### Inferences
- **Build in emergency reserves:** for example, 2 "reserve" days per week that don't roll over. Weekly reserves had the best rebound rate (55%) in the step study. Make them a little costly or scarce so people protect them, which is part of why they work.
- **Use tiered or range goals for every habit:** a floor ("minimum version", e.g., 2 minutes or 10 push-ups) and a target ("full version"). Count the floor as a full success for consistency, and celebrate the full version separately. This is the range-goal structure with the low end as the re-entry ramp. Keep the floor from being trivial, per Scott's caveat.
- **The day after a miss** is exactly where reserves matter: if a reserve absorbed the miss, the streak survives and the user is in "rebound" mode, not "restart" mode.

### Gaps
- I found no rigorous RCT evidence for BJ Fogg's Tiny Habits as a method. The evidence I'm aware of is mostly Fogg's own book and programme data, which I did not verify this session. The "minimum viable version" idea is better supported indirectly by range goals and reserves than by Tiny Habits studies.
- I did not find Milkman's or others' published work on "elastic habits" (a Stephen Guise popularisation). No empirical evidence was located.
- Full effect sizes and statistics for the OBHDP studies could not be extracted (the PDF was unreadable via fetch).

---

## 4. The fresh start effect: benefits, downsides of waiting for big dates, and self-made fresh starts

### Takeaway
Temporal landmarks (Mondays, months, birthdays, New Year) reliably spike goal initiation, partly because they separate people from their "past imperfect self". But the landmark can be manufactured. Relabelling an ordinary date as a beginning produced 3–6x increases in goal-reminder sign-ups. Waiting for a distant landmark also has a cost: boundaries make people neglect real obstacles.

### Cited Findings
- **Dai, Milkman & Riis 2014, "The Fresh Start Effect," Management Science.** Google searches for "diet" peak at the start of a week, month or year and decline over the period. Gym visits by Penn undergraduates rose at the start of a semester, week, month or year and after birthdays (except 21st birthdays). On stickK, data from more than 40,000 users showed more goal commitments at the start of periods, after birthdays and after holidays. [Strong: multiple large observational datasets] — [Knowledge at Wharton](https://knowledge.wharton.upenn.edu/article/need-fresh-start-heres-begin/); [paper PDF](https://faculty.wharton.upenn.edu/wp-content/uploads/2014/06/Dai_Fresh_Start_2014_Mgmt_Sci.pdf)
  - **Side finding (stickK):** 78% of users who put money at stake reached their goals versus 35% who didn't. This is self-selected and correlational. — [Knowledge at Wharton](https://knowledge.wharton.upenn.edu/article/need-fresh-start-heres-begin/)
  - **Caveat:** motivation from landmarks may be short-lived. — [Knowledge at Wharton](https://knowledge.wharton.upenn.edu/article/need-fresh-start-heres-begin/)
- **Dai, Milkman & Riis 2015, "Put Your Imperfections Behind You," Psychological Science 26(12):1927–1936. Five experiments.** [Moderate: randomized online/lab studies; some hypothetical] — [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4839284)
  - **Study 1A (MTurk):** labelling March 20 as "the First Day of Spring" vs. "the Third Thursday in March" raised the share choosing a goal reminder for that day from **7.23% to 25.61%** (p=.001). — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4839284)
  - **Study 1B (university pool, n=278):** "First Day of Summer Break" vs. "Administrative Day" raised the rate from **4.35% to 28.57%** (p<.0001). — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4839284)
  - **Study 2 (n=216, people who had failed a 2013 goal):** listing reasons the New Year felt like a meaningful new beginning (vs. ordinary) roughly tripled goal-website clicks (0.62 vs. 0.21) and increased review time by 46%. — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4839284)
  - **Study 4 (n=300):** new-beginning framing increased motivation (5.05 vs. 4.42), mediated by psychological dissociation from the past imperfect self (indirect effect b=0.07, CI [0.003, 0.22]). — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4839284)
  - **Limits:** the effect depends on how meaningful the landmark feels to the person. The Yom Kippur relabel worked only for Jewish participants and reversed for others. Engagement in Study 2 was low (82% clicked nothing). Studies 3 and 4 were hypothetical scenarios. — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4839284)
- **Hennecke & Converse (SPPS), "Next Week, Next Month, Next Year: How Perceived Temporal Boundaries Affect Initiation Expectations."** Highlighting the start of a week or month raised expectations of starting a goal. **Planners neglect situational constraints when judging start opportunities after a boundary**: the boundary makes the goal feel further away and hides obstacles. In a field experiment, aspiring dieters were willing to give up 1 week of an expensive weight-loss programme in order to start on a day perceived to follow a boundary. Converse warns that this can backfire, and advises using an upcoming fresh start as motivation but planning "as if it's today." [Moderate] — [UVA Batten](https://batten.virginia.edu/research/next-week-next-month-next-year-how-perceived-temporal-boundaries-affect-initiation-expectations/); [UVA Today](https://archive.news.virginia.edu/content/new-year-really-enough-motivation-create-new-you/)
- **Making your own landmarks:** Milkman suggests treating an ordinary date (e.g., United Nations Day) as a fresh start, and notes that smaller landmarks like "next Monday" also work. [Expert recommendation, supported by the Study 1A/1B relabelling results] — [Knowledge at Wharton](https://knowledge.wharton.upenn.edu/article/need-fresh-start-heres-begin/)
- **Dai & Li 2018/2019 review (Current Opinion in Psychology, doi 10.1016/j.copsyc.2018.04.012)** has sections on "adverse effects of experiencing temporal landmarks on motivation" and "future temporal landmarks and planning for goal initiation". I could not extract the body text. — [PDF](https://anderson-review.ucla.edu/wp-content/uploads/2021/03/Dai-Li_2018_TemporalLandmarks_CurrentOpinioninPsychology.pdf)

### Inferences
- **For this user (waiting for Jan 1 or his Jan 21 birthday):** the evidence says landmarks work, but the waiting days are a real cost, and distant landmarks encourage naive plans that ignore obstacles. The app should **manufacture landmarks on demand**: every comeback becomes a named beginning ("Day 1 of Comeback #3", "Week 1 of Chapter 2", or the next Monday or 1st of the month if it is within a few days). The 3–6x relabelling effects in Studies 1A and 1B are the strongest support for this.
- **Use the separation mechanism deliberately:** a "close the chapter" moment after a slip (archive the old run and start a new chapter with its own title) creates the dissociation from the "past imperfect self" that mediates the effect, without erasing his cumulative totals.
- **Keep big dates as boosts, not start lines:** let him tag Jan 21 as a milestone or "chapter launch", but the app should start the tiny version today and use the birthday as a planned level-up. That follows Converse's advice to use the fresh start for motivation but plan as if it's today, with obstacle planning (if-then plans).
- Pre-schedule recurring fresh-start prompts (Mondays, the 1st of the month) as low-cost re-entry points for lapsed users.

### Gaps
- Koo, Dai, Mai & Song 2020 (SSRN 3621221) on temporal landmarks and goal progress appeared in search results ([PDF](https://anderson-review.ucla.edu/wp-content/uploads/2021/03/Koo-Dai-Mai0Song_TemporalLandmark2020_SSRN-id3621221.pdf)), but I did not read it.
- I did not retrieve field "fresh start" savings interventions (e.g., Beshears, Dai, Milkman & Benartzi on retirement-savings mailers).
- I found no study that directly compares a self-generated "any day" fresh start with a natural landmark in a real behaviour-change setting.
- Evidence that landmarks hurt people who are doing well (Dai et al. found disruption effects for high performers in other work) is not verified here.

---

## 5. "Never miss twice", lapse length and recovery probability, and the "what-the-hell" effect

### Takeaway
"Never miss twice" has no direct empirical test that I could find. It is consistent with Lally's finding that single misses are harmless and repeated misses are harmful, and with the step-study rebound data, but no study shows a cliff at exactly two misses. The best causal evidence on "the day after a miss" is Milkman's megastudy: a tiny bonus for returning after a missed workout was the top-performing intervention.

### Cited Findings
- **Milkman, Duckworth et al. 2021, Nature megastudy (24 Hour Fitness, over 60,000 members, 53–54 interventions, 4 weeks):** the best intervention gave members a small extra reward (about 9–10 cents' worth of points, on top of the standard ~25¢ per workout) for returning to the gym after a missed planned workout. Exercise increased about 27% in coverage. 45% of the interventions raised attendance during the programme, but only about 8% had effects measurable after the 4 weeks. [Strong for short-term; weak persistence] — [Penn Today](https://penntoday.upenn.edu/news/wharton-study-best-ways-boost-workout-habits); [CMU](https://www.cmu.edu/dietrich/news/news-stories/2021/megastudy-exercise.html); [Nature News & Views PDF](https://media.nature.com/original/magazine-assets/d41586-021-03400-x/d41586-021-03400-x.pdf)
- **Rebound after a miss depends on goal structure:** the next-day rebound was 55% with weekly reserves vs. 37% with a rigid 7-day goal (Sharif & Shu step study, see Section 3). — [UCLA Anderson Review](https://anderson-review.ucla.edu/emergency-reserves/)
- **Lally 2010:** single misses are not harmful, but repeated omissions are cumulatively harmful. — [BPS](https://bps.org.uk/research-digest/how-form-habit)
- **"What-the-hell" effect:** the term comes from dieting research (Herman & Polivy) and from Cochran & Tesser 1996, "The 'what the hell' effect: Some effects of goal proximity and goal framing on performance" (in Martin & Tesser, *Striving and Feeling*). It describes abandoning a goal entirely after one violation. Secondary sources note that follow-up studies did not replicate the disinhibition effect consistently. [Weak–Moderate; contested] — [EFPSA blog](https://more.efpsa.org/rpblog/?p=1172); [Frontiers in Psychology 2015](https://www.frontiersin.org/articles/10.3389/fpsyg.2015.00926)
- **Response to the first slip is key (Virginia Tech consumer behaviour research, 2014):** coverage reports that how people respond to an initial slip predicts goal success or failure. I saw only the headline and did not read the study details. — [VT News](https://news.vt.edu/content/news_vt_edu/en/articles/2014/05/050214-pamplin-failureresponse.html)

### Inferences
- **Design the day after a miss as the most important screen in the app.** Give a visible bonus for coming back ("Comeback +1", double points or a badge), based on the megastudy winner. Reward the return, not the streak.
- **"Never miss twice" can be used as a soft framing** ("Today's rep counts double"), but don't present it as science and don't trigger a harsh failure state on miss #2. The evidence supports "fewer, shorter gaps are better" as a gradient, not as a two-miss threshold.
- **Multi-day absence:** after 2 or more misses, switch to the floor version only, offer the fresh-start relabel ("New chapter starts today"), and keep cumulative totals visible. After weeks away, run an onboarding-like re-entry (re-pick the tiny version, re-set cues) instead of showing the gap.
- Effects fade after incentives end (8% persistence in the megastudy), so comeback bonuses should keep running, not be one-off.

### Gaps
- **I found no published lapse-length vs. return-probability curve** from habit apps (e.g., P(return | 1, 2, 7 or 30 days missed)). This is the key missing data point. Duolingo and others have not published it.
- "Never miss twice" (popularised by James Clear) has no empirical test that I found. [No evidence found]
- I couldn't verify the details of the Virginia Tech 2014 slip-response study.

---

## 6. Overestimating short-term change and underestimating long-term compounding (planning fallacy, exponential growth bias)

### Takeaway
People systematically underestimate exponential and cumulative growth. Showing projected long-term growth can raise intentions and sometimes behaviour (in the savings domain), but the bias is sticky and simple graphs don't always fix it.

### Cited Findings
- **Exponential growth bias (EGB):** introduced to economics by Stango & Zinman (2009). Underestimating compounding was linked to more borrowing and less saving (credit-card data). [Moderate–Strong] — [NBER w17927](https://www.nber.org/papers/w17927.pdf); [RAND WR873](https://www.rand.org/content/dam/rand/pubs/working_papers/2012/RAND_WR873-2.pdf)
- **McKenzie & Liersch (JMR):** people systematically underestimate savings growth, and showing the exponential growth of savings before decisions may be a simple, effective way to increase saving. — [McKenzie & Liersch PDF](https://pages.ucsd.edu/~mckenzie/McKenzie&LierschInPressJMR.pdf)
- **Field intervention (Goda, Manchester & Sojourner):** mailed and online projections of how contributions would grow changed contribution levels. A related estimate suggests that eliminating EGB and present bias would raise retirement savings by about 12%. [Moderate; known only from a search-result summary, original Goda et al. paper not retrieved, so verify before citing] — [ESRI WP611 (cites this literature)](https://www.esri.ie/system/files/publications/WP611.pdf)
- **Limits:** Levy & Tasoff found EGB did not respond to a simple graphical intervention, and subjects were unaware of their bias. McGowan, Lunn & Robertson found that highlighting exponential growth raised savings intentions, but most participants still showed the bias. [Moderate] — [Levy & Tasoff](https://personal.lse.ac.uk/levymr/papers/LevyTasoff.pdf); [ESRI WP611](https://www.esri.ie/system/files/publications/WP611.pdf)

### Inferences
- Show **cumulative totals and projections** ("At your 30-day pace, you'll have done 3,650 push-ups and 180 hours of reading by Jan 21, 2028") prominently, especially on the miss screen. A miss reduces the total trivially (e.g., "1 of 365"), which reframes the slip's size.
- Use concrete, personally meaningful units (hours, books, km) rather than abstract curves. Graphs alone don't fix EGB (Levy & Tasoff).
- Pair a "10-year view" with near-term realism: small daily floor goals, not heroic short-term targets.

### Gaps
- I did not retrieve Buehler, Griffin & Ross's planning-fallacy research or evidence on "people overestimate what they can do in a year and underestimate a decade" (a popular quote with no empirical study behind it). [No evidence found for the quote itself]
- I found no study that applies cumulative-projection framing to habit apps or exercise specifically. The transfer from savings is an inference.

---

## 7. Re-engagement after lapses in apps (nudges, reactivation messages, churn)

### Takeaway
There is very little published, rigorous data on habit-app re-engagement after lapses. The best evidence is indirect: rewarding the return (megastudy), slack mechanics (Duolingo freezes and amulet) and not dwelling on broken streaks (Silverman & Barasch). Barasch reports that messages about lapsed streaks typically fail.

### Cited Findings
- Messaging about lapsed streaks typically fails, because people drop off once a streak ends (Barasch). — [CU Boulder news](https://www.colorado.edu/business/news/2023/04/20/research-streaks-marketing-tech-barasch)
- A returning-after-miss bonus was the top intervention among 53+ tested, at about +27% exercise. — [Penn Today](https://penntoday.upenn.edu/news/wharton-study-best-ways-boost-workout-habits)
- The weekend pass gave +4% return a week later, and the streak wager gave +14% Day-7 retention (Duolingo). — [Duolingo blog](https://blog.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals)
- Only about 8% of megastudy interventions had effects lasting past 4 weeks, so most nudges fade. — [Penn Today](https://penntoday.upenn.edu/news/wharton-study-best-ways-boost-workout-habits)

### Inferences
- Reactivation messages should not say "You lost your 23-day streak." They should invite a tiny return ("2 minutes counts; your 140 total reps are still here") and pair it with a manufactured fresh start ("Monday is Day 1 of a new chapter").
- Remove guilt from returning after weeks away: no gap-shaming calendar full of red Xs on the home screen.

### Gaps
- I found no peer-reviewed studies of churn curves after missed days in habit or health apps, and no RCTs of specific reactivation-message wording for habit apps. Duolingo's notification experiments (e.g., the Taplytics write-up) were not retrieved in detail.
- The self-compassion literature (e.g., Breines & Chen 2012, self-compassion increasing self-improvement motivation after failure; Wohl et al. 2010, self-forgiveness for procrastination) is highly relevant to this user's "lazy/stupid" self-talk but was outside this session's retrieval. Another researcher should verify it before it is used.
