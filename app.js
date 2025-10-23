// --- BANCO DE PERGUNTAS (v6) ---
// CORRIGIDO: Erros de sintaxe 'type:t:'
const questionBank = {
  presentPerfect: [
    { // Nível 1: Forma Básica (HAVE/HAS + P.P.)
      level: 1,
      questions: [
        { type: 'mcq', question: "'______ you ever ______ (be) to another country for work?'", options: ["Did / go", "Have / been", "Do / be"], answer: "Have / been" },
        { type: 'fill', question: "I ______ (not see) the new manager yet. Is he here?", answer: "haven't seen" },
        { type: 'mcq', question: "'She ______ (finish) three major projects this year.'", options: ["finished", "is finishing", "has finished"], answer: "has finished" },
        { type: 'fill', question: "We ______ (live) in this city for ten years.", answer: "have lived" },
        { type: 'mcq', question: "'I ______ (just / send) the email.'", options: ["have just sent", "did just send", "am sending"], answer: "have just sent" },
        { type: 'fill', question: "______ you ______ (finish) the report yet?", answer: "Have / finished" },
        { type: 'mcq', question: "He's unemployed. He ______ (not have) a job since last May.", options: ["didn't have", "doesn't have", "hasn't had"], answer: "hasn't had" },
        { type: 'fill', question: "My boss ______ (work) here since 2010.", answer: "has worked" }
      ]
    },
    { // Nível 2: Advérbios (Yet, Already, Just, For, Since)
      level: 2,
      questions: [
        { type: 'mcq', question: "'Have you spoken to him?' 'No, not ______.'", options: ["yet", "already", "ever"], answer: "yet" },
        { type: 'mcq', question: "I've ______ seen this movie. I don't want to see it again.", options: ["yet", "already", "never"], answer: "already" },
        { type: 'fill', question: "They ______ ______ (just / arrive) from the meeting.", answer: "have just arrived" },
        { type: 'mcq', question: "I've worked here ______ 2019.", options: ["for", "since", "at"], answer: "since" },
        { type: 'mcq', question: "He has been a manager ______ three years.", options: ["for", "since", "in"], answer: "for" },
        { type: 'fill', question: "We ______ (not decide) on a new supplier yet.", answer: "haven't decided" },
        { type: 'fill', question: "I ______ ______ (never / be) to Japan, but I'd like to go.", answer: "have never been" },
        { type: 'mcq', question: "This is the first time I ______ (drive) this car.", options: ["drove", "am driving", "have driven"], answer: "have driven" }
      ]
    },
    { // Nível 3: Present Perfect vs. Simple Past
      level: 3,
      questions: [
        { type: 'mcq', question: "I ______ (see) him yesterday.", options: ["have seen", "saw", "see"], answer: "saw" },
        { type: 'mcq', question: "I ______ (see) him this week.", options: ["have seen", "saw", "see"], answer: "have seen" },
        { type: 'fill', question: "She ______ (finish) the project last night.", answer: "finished" },
        { type: 'fill', question: "She ______ (finish) the project already.", answer: "has finished" },
        { type: 'mcq', question: "______ you ______ (eat) breakfast this morning?", options: ["Have / eaten", "Did / eat", "Do / eat"], answer: "Did / eat" },
        { type: 'mcq', question: "______ you ______ (eat) breakfast yet?", options: ["Have / eaten", "Did / eat", "Do / eat"], answer: "Have / eaten" },
        { type: 'fill', question: "We ______ (live) here in 2010.", answer: "lived" },
        { type: 'fill', question: "We ______ (live) here since 2010.", answer: "have lived" }
      ]
    },
    { // Nível 4: Present Perfect Continuous
      level: 4,
      questions: [
        { type: 'fill', question: "I am tired. I ______ (work) all day.", answer: "have been working" },
        { type: 'mcq', question: "She ______ (study) English for five years.", options: ["is studying", "has been studying", "studied"], answer: "has been studying" },
        { type: 'fill', question: "How long ______ you ______ (wait) for me?", answer: "have / been waiting" },
        { type: 'mcq', question: "It ______ (rain) since this morning.", options: ["rained", "is raining", "has been raining"], answer: "has been raining" },
        { type: 'fill', question: "They ______ (talk) on the phone for an hour.", answer: "have been talking" },
        { type: 'mcq', question: "He ______ (not feel) well recently.", options: ["didn't feel", "hasn't been feeling", "isn't feeling"], answer: "hasn't been feeling" },
        { type: 'fill', question: "We ______ (develop) this new software for months.", answer: "have been developing" },
        { type: 'fill', question: "What ______ you ______ (do) lately?", answer: "have / been doing" }
      ]
    },
    { // Nível 5: Present Perfect Simple vs. Continuous
      level: 5,
      questions: [
        { type: 'mcq', question: "I ______ (read) this book all morning. I'm on page 50.", options: ["have read", "have been reading"], answer: "have been reading" },
        { type: 'mcq', question: "I ______ (read) three articles today.", options: ["have read", "have been reading"], answer: "have read" },
        { type: 'fill', question: "She ______ (write) 5 emails. (Focus on completion)", answer: "has written" },
        { type: 'fill', question: "She ______ (write) emails all day. (Focus on duration)", answer: "has been writing" },
        { type: 'mcq', question: "They ______ (build) this bridge for two years.", options: ["have built", "have been building"], answer: "have been building" },
        { type: 'mcq', question: "They ______ (finally / build) the bridge.", options: ["have finally built", "have been finally building"], answer: "have finally built" },
        { type: 'fill', question: "How many coffees ______ you ______ (drink) today?", answer: "have / drunk" },
        { type: 'fill', question: "He looks tired. He ______ (not sleep) well.", answer: "hasn't been sleeping" }
      ]
    },
    { // Nível 6: 'Been' vs. 'Gone'
      level: 6,
      questions: [
        { type: 'mcq', question: "'Where is the manager?' 'He ______ to lunch.' (He is not here)", options: ["has been", "has gone"], answer: "has gone" },
        { type: 'mcq', question: "I ______ to that new restaurant. It's very good. (I went and came back)", options: ["have been", "have gone"], answer: "have been" },
        { type: 'fill', question: "She's not in the office. I think she ______ (go) home.", answer: "has gone" },
        { type: 'fill', question: "I ______ (be) to New York twice. I love that city.", answer: "have been" },
        { type: 'mcq', question: "They ______ to the bank, they will be back soon.", options: ["have been", "have gone"], answer: "have gone" },
        { type: 'mcq', question: "Have you ever ______ to a sales conference?", options: ["been", "gone"], answer: "been" },
        { type: 'fill', question: "My keys are not here! Someone ______ (take) them!", answer: "has taken" }, // Mistura
        { type: 'fill', question: "The CEO ______ (go) to Paris for a meeting. He returns on Friday.", answer: "has gone" }
      ]
    },
    { // Nível 7: Present Perfect Passive
      level: 7,
      questions: [
        { type: 'fill', question: "The report ______ (finish / just).", answer: "has just been finished" },
        { type: 'mcq', question: "The new software ______ (install) on all computers.", options: ["has installed", "has been installed", "installed"], answer: "has been installed" },
        { type: 'fill', question: "The clients ______ (not inform) yet.", answer: "haven't been informed" },
        { type: 'mcq', question: "______ the email ______ (send)?", options: ["Has / sent", "Has / been sent", "Did / send"], answer: "Has / been sent" },
        { type: 'fill', question: "This building ______ (not clean) for weeks.", answer: "hasn't been cleaned" },
        { type: 'mcq', question: "A decision ______ (make / finally).", options: ["has finally made", "has finally been made", "was finally made"], answer: "has finally been made" },
        { type: 'fill', question: "All the products ______ (sell).", answer: "have been sold" },
        { type: 'fill', question: "The meeting ______ (cancel).", answer: "has been cancelled" }
      ]
    },
    { // Nível 8: Revisão Mista (Simple Past, PP, PPC)
      level: 8,
      questions: [
        { type: 'mcq', question: "He ______ (work) for this company for 10 years, and he still works here.", options: ["worked", "has been working", "was working"], answer: "has been working" },
        { type: 'mcq', question: "He ______ (work) for that company for 10 years before he quit.", options: ["worked", "has worked", "has been working"], answer: "worked" },
        { type: 'fill', question: "I ______ (lose) my keys. I can't find them anywhere.", answer: "have lost" },
        { type: 'fill', question: "I ______ (lose) my keys yesterday, but I found them later.", answer: "lost" },
        { type: 'mcq', question: "What ______ (you / do) when I called you?", options: ["were you doing", "have you done", "did you do"], answer: "were you doing" }, // Past Continuous
        { type: 'fill', question: "They ______ (live) in London since 2015.", answer: "have been living" },
        { type: 'fill', question: "They ______ (move) to London in 2015.", answer: "moved" },
        { type: 'mcq', question: "She ______ (never / see) this movie before.", options: ["has never seen", "never saw", "was never seeing"], answer: "has never seen" }
      ]
    },
    { // Nível 9: Estruturas Avançadas (BUG CORRIGIDO AQUI)
      level: 9,
      questions: [
        { type: 'mcq', question: "This is the best presentation I ______ (ever / see).", options: ["ever saw", "have ever seen", "was ever seeing"], answer: "have ever seen" },
        { type: 'fill', question: "It's been a long time since I ______ (see) her.", answer: "saw" }, // <-- BUG CORRIGIDO (era type:t:)
        { type: 'mcq', question: "I'd rather you ______ (not tell) anyone about this.", options: ["didn't tell", "haven't told", "don't tell"], answer: "didn't tell" },
        { type: 'fill', question: "By the time he arrived, we ______ (already / leave).", answer: "had already left" }, // Past Perfect
        { type: 'mcq', question: "He wishes he ______ (study) harder for the test.", options: ["studied", "had studied", "has studied"], answer: "had studied" },
        { type: 'fill', question: "This is the second time I ______ (call) you today.", answer: "have called" },
        { type: 'fill', question: "He ______ (fire) last week.", answer: "was fired" }, // <-- BUG CORRIGIDO (era type:t:)
        { type: 'mcq', question: "I haven't seen him ______ ages.", options: ["since", "for", "in"], answer: "for" }
      ]
    },
    { // Nível 10: Revisão Final Avançada
      level: 10,
      questions: [
        { type: 'fill', question: "The project ______ (work) on for 3 months, but it ______ (not / finish) yet.", answer: "has been worked / hasn't been finished" },
        { type: 'mcq', question: "When I ______ (get) to the office, the meeting ______ (already / start).", options: ["got / had already started", "got / has already started", "have gotten / started"], answer: "got / had already started" },
        { type: 'fill', question: "He ______ (be) the CEO since 2018, after the previous one ______ (retire).", answer: "has been / retired" },
        { type: 'mcq', question: "How long ______ (you / learn) to code before you ______ (get) your first job?", options: ["had you been learning / got", "have you learned / got", "did you learn / have gotten"], answer: "had you been learning / got" },
        { type: 'fill', question: "This report ______ (need) to be finished by tomorrow.", answer: "needs" }, // Pegadinha
        { type: 'fill', question: "This report ______ (need) to be finished yesterday.", answer: "needed" }, // Pegadinha
        { type: 'mcq', question: "I ______ (not / speak) to him this week at all.", options: ["didn't speak", "haven't spoken", "don't speak"], answer: "haven't spoken" },
        { type: 'fill', question: "If I ______ (know) you were coming, I ______ (bake) a cake.", answer: "had known / would have baked" } // 3rd Conditional
      ]
    }
  ],
  comparatives: [
    { // Nível 1: Comparativos Básicos (-er, more)
      level: 1,
      questions: [
        { type: 'mcq', question: "Our new office is ______ (big) than the old one.", options: ["big", "more big", "bigger"], answer: "bigger" },
        { type: 'fill', question: "This year's report is ______ (bad) than last year's.", answer: "worse" },
        { type: 'mcq', question: "This task is ______ (difficult) than the previous one.", options: ["more difficult", "difficulter", "most difficult"], answer: "more difficult" },
        { type: 'fill', question: "The staff here is ______ (friendly) than in my old company.", answer: "friendlier" },
        { type: 'mcq', question: "Online shopping is often ______ (cheap) than going to a physical store.", options: ["cheap", "more cheap", "cheaper"], answer: "cheaper" },
        { type: 'fill', question: "I think this product's quality is ______ (good) than the competitor's.", answer: "better" },
        { type: 'mcq', question: "This software is much ______ (easy) to use.", options: ["easy", "more easy", "easier"], answer: "easier" },
        { type: 'fill', question: "A luxury hotel is ______ (expensive) than a budget hotel.", answer: "more expensive" }
      ]
    },
    { // Nível 2: Irregulares (good, bad, far)
      level: 2,
      questions: [
        { type: 'fill', question: "Your presentation was ______ (good) than mine.", answer: "better" },
        { type: 'fill', question: "The new update is ______ (bad) than the old one.", answer: "worse" },
        { type: 'mcq', question: "The station is ______ (far) than I thought.", options: ["farer", "further", "more far"], answer: "further" },
        { type: 'fill', question: "We need ______ (little) time to finish this, not more.", answer: "less" },
        { type: 'fill', question: "This product has ______ (many) features than the other one.", answer: "more" },
        { type: 'mcq', question: "His performance was ______ (bad) than anyone else's.", options: ["bad", "baddest", "worse"], answer: "worse" },
        { type: 'fill', question: "For ______ (far) information, please visit our website.", answer: "further" },
        { type: 'fill', question: "He has ______ (little) money than his brother.", answer: "less" }
      ]
    },
    { // Nível 3: Superlativos Básicos (the -est, the most)
      level: 3,
      questions: [
        { type: 'fill', question: "This is ______ (tall) building in the city.", answer: "the tallest" },
        { type: 'mcq', question: "She is ______ (intelligent) person in our team.", options: ["the most intelligent", "the intelligentest", "most intelligent"], answer: "the most intelligent" },
        { type: 'fill', question: "What is ______ (cheap) way to travel?", answer: "the cheapest" },
        { type: 'fill', question: "It was ______ (boring) meeting I've ever attended.", answer: "the most boring" },
        { type: 'mcq', question: "This is ______ (heavy) box of all.", options: ["the heavier", "the heaviest", "the most heavy"], answer: "the heaviest" },
        { type: 'fill', question: "He is ______ (popular) manager in the company.", answer: "the most popular" },
        { type: 'fill', question: "Amazon is one of ______ (big) companies in the world.", answer: "the biggest" },
        { type: 'mcq', question: "Who is ______ (fast) runner on the team?", options: ["the fastest", "the faster", "the most fast"], answer: "the fastest" }
      ]
    },
    { // Nível 4: Superlativos Irregulares
      level: 4,
      questions: [
        { type: 'fill', question: "This is ______ (good) product on the market.", answer: "the best" },
        { type: 'fill', question: "That was ______ (bad) coffee I've ever had.", answer: "the worst" },
        { type: 'mcq', question: "This is ______ (far) I can run.", options: ["the farthest", "the farrest", "the most far"], answer: "the farthest" },
        { type: 'fill', question: "He has ______ (little) experience on the team.", answer: "the least" },
        { type: 'fill', question: "She has ______ (many) clients.", answer: "the most" },
        { type: 'mcq', question: "What is ______ (bad) thing that could happen?", options: ["the baddest", "the worse", "the worst"], answer: "the worst" },
        { type: 'fill', question: "This is ______ (good) option, in my opinion.", answer: "the best" },
        { type: 'fill', question: "This topic is ______ (little) important one.", answer: "the least" }
      ]
    },
    { // Nível 5: Comparativos de Igualdade (as...as)
      level: 5,
      questions: [
        { type: 'mcq', question: "Our new supplier is not ______ (reliable) as the old one.", options: ["as reliable", "more reliable", "reliabler"], answer: "as reliable" },
        { type: 'fill', question: "This model is ______ (expensive) as that one.", answer: "as expensive" },
        { type: 'fill', question: "He doesn't work ______ (hard) as his sister.", answer: "as hard" },
        { type: 'mcq', question: "My computer is just ______ (fast) as yours.", options: ["so fast", "as fast", "faster"], answer: "as fast" },
        { type: 'fill', question: "The presentation wasn't ______ (good) as I expected.", answer: "as good" },
        { type: 'fill', question: "She speaks English ______ (fluently) as a native speaker.", answer: "as fluently" },
        { type: 'mcq', question: "Is this meeting ______ (long) as the last one?", options: ["as long", "longer", "so long"], answer: "as long" },
        { type: 'fill', question: "I don't have ______ (much) time as I need.", answer: "as much" }
      ]
    },
    { // Nível 6: Inferioridade (less...than)
      level: 6,
      questions: [
        { type: 'mcq', question: "This phone is ______ (expensive) than the iPhone.", options: ["less expensive", "least expensive", "not as expensive"], answer: "less expensive" },
        { type: 'fill', question: "This meeting was ______ (productive) than the last one.", answer: "less productive" },
        { type: 'mcq', question: "He is ______ (interested) in the project than she is.", options: ["little", "less", "least"], answer: "less" },
        { type: 'fill', question: "This method is ______ (efficient) than the old one.", answer: "less efficient" },
        { type: 'mcq', question: "We have ______ (time) than we thought.", options: ["less", "little", "fewer"], answer: "less" },
        { type: 'mcq', question: "There are ______ (people) in the office today.", options: ["less", "fewer"], answer: "fewer" }, // less vs fewer
        { type: 'fill', question: "This car uses ______ (gasoline) than my old one.", answer: "less" },
        { type: 'fill', question: "I have ______ (problems) now that I changed jobs.", answer: "fewer" } // less vs fewer
      ]
    },
    { // Nível 7: Superlativo de Inferioridade (the least)
      level: 7,
      questions: [
        { type: 'fill', question: "This is ______ (expensive) model we have.", answer: "the least expensive" },
        { type: 'mcq', question: "Of all the options, this is ______ (practical).", options: ["less practical", "the least practical", "the most unpractical"], answer: "the least practical" },
        { type: 'fill', question: "He is ______ (qualified) candidate for the job.", answer: "the least qualified" },
        { type: 'fill', question: "This was ______ (difficult) test of all.", answer: "the least difficult" },
        { type: 'mcq', question: "I want to spend ______ (little) amount of money possible.", options: ["the less", "the least", "the smallest"], answer: "the least" },
        { type: 'fill', question: "She was ______ (worried) person in the room.", answer: "the least worried" },
        { type: 'mcq', question: "This is ______ (common) way to solve the problem.", options: ["the least common", "the less common", "the commonest"], answer: "the least common" },
        { type: 'fill', question: "It's ______ (important) detail, we can ignore it.", answer: "the least important" }
      ]
    },
    { // Nível 8: Modificadores (much, a lot, a bit, slightly)
      level: 8,
      questions: [
        { type: 'fill', question: "This project is ______ (much / difficult) than the last one.", answer: "much more difficult" },
        { type: 'mcq', question: "This car is ______ (a bit / expensive) than I wanted.", options: ["a bit expensive", "a bit more expensive", "a bit expensiver"], answer: "a bit more expensive" },
        { type: 'fill', question: "He is ______ (a lot / taller) than his brother.", answer: "a lot taller" },
        { type: 'fill', question: "The new software is ______ (slightly / better).", answer: "slightly better" },
        { type: 'mcq', question: "The results are ______ (far / worse) than we expected.", options: ["far worse", "far bad", "far worst"], answer: "far worse" },
        { type: 'fill', question: "This option is ______ (significantly / cheaper).", answer: "significantly cheaper" },
        { type: 'fill', question: "I feel ______ (much / good) today.", answer: "much better" },
        { type: 'mcq', question: "This process is ______ (a little / complicated).", options: ["a little complicated", "a little more complicated", "a little as complicated"], answer: "a little more complicated" }
      ]
    },
    { // Nível 9: Estruturas Duplas (The... the...)
      level: 9,
      questions: [
        { type: 'fill', question: "______ (soon) we start, ______ (soon) we finish.", answer: "The sooner / the sooner" },
        { type: 'mcq', question: "______ (harder) you work, ______ (more) you earn.", options: ["The harder / the more", "Harder / more", "The hard / the most"], answer: "The harder / the more" },
        { type: 'fill', question: "______ (more) you practice, ______ (better) you become.", answer: "The more / the better" },
        { type: 'fill', question: "______ (much) money he makes, ______ (unhappy) he seems.", answer: "The more / the unhappier" },
        { type: 'mcq', question: "______ (less) I sleep, ______ (tired) I feel.", options: ["The less / the more tired", "Less / more tired", "The least / the most tired"], answer: "The less / the more tired" },
        { type: 'fill', question: "______ (big) the risk, ______ (high) the reward.", answer: "The bigger / the higher" },
        { type: 'fill', question: "______ (early) we leave, ______ (good) the traffic will be.", answer: "The earlier / the better" },
        { type: 'mcq', question: "______ (more) I learn, ______ (less) I feel I know.", options: ["More / Less", "The more / The less", "The most / The least"], answer: "The more / The less" }
      ]
    },
    { // Nível 10: Revisão Mista Avançada
      level: 10,
      questions: [
        { type: 'mcq', question: "This is ______ (impressive) presentation of the two.", options: ["the most impressive", "the more impressive", "impressiver"], answer: "the more impressive" },
        { type: 'fill', question: "He is ______ (by far / talented) designer on the team.", answer: "by far the most talented" },
        { type: 'mcq', question: "This year's profits are not ______ (good) last year's.", options: ["as good as", "better than", "as better as"], answer: "as good as" },
        { type: 'fill', question: "She is ______ (one of / smart) people I know.", answer: "one of the smartest" },
        { type: 'fill', question: "This is ______ (second / long) river in the world.", answer: "the second longest" },
        { type: 'mcq', question: "He drives ______ (careful) than his wife.", options: ["more careful", "more carefully", "carefullier"], answer: "more carefully" },
        { type: 'fill', question: "The situation is ______ (serious) than we first thought.", answer: "more serious" },
        { type: 'fill', question: "______ (less) you say, ______ (better).", answer: "The less / the better" }
      ]
    }
  ],
  vocabulary: [
    { // Nível 1: Termos Básicos (Equipe, Orçamento, Concorrente)
      level: 1,
      questions: [
        { type: 'mcq', question: "A low-price hotel is a ______ hotel.", options: ["budget", "top-range", "competitor"], answer: "budget" },
        { type: 'fill', question: "The employees of a company are the ______. (staff)", answer: "staff" },
        { type: 'mcq', question: "A supermarket with many products has a ______.", options: ["market segment", "wide range", "mid-range"], answer: "wide range" },
        { type: 'mcq', question: "The industry is very ______.", options: ["competitive", "competition", "competitor"], answer: "competitive" },
        { type: 'fill', question: "Apple's main ______ is Samsung. (competitor)", answer: "competitor" },
        { type: 'mcq', question: "A 'five-star' hotel is in the ______ segment.", options: ["top-range", "mid-range", "budget"], answer: "top-range" },
        { type: 'fill', question: "We offer very high ______. (quality)", answer: "quality" },
        { type: 'mcq', question: "Our target audience is our ______.", options: ["market segment", "staff", "quality"], answer: "market segment" }
      ]
    },
    { // Nível 2: Produtos e Serviços
      level: 2,
      questions: [
        { type: 'fill', question: "The car is not new, it is ______. (second-hand)", answer: "second-hand" },
        { type: 'mcq', question: "This product is very good, it is ______. (reliable)", options: ["reliable", "budget", "unreliable"], answer: "reliable" },
        { type: 'fill', question: "A product that is not expensive is ______. (affordable)", answer: "affordable" },
        { type: 'mcq', question: "The opposite of 'top-range' is ______. (low-end)", options: ["mid-range", "low-end", "staff"], answer: "low-end" },
        { type: 'fill', question: "We offer a wide ______ of services. (range)", answer: "range" },
        { type: 'mcq', question: "This product is easy to use. It is ______.", options: ["user-friendly", "top-range", "competitive"], answer: "user-friendly" },
        { type: 'fill', question: "This watch is expensive. It's a ______ item. (luxury)", answer: "luxury" },
        { type: 'fill', question: "This is our newest ______ in the shop. (product)", answer: "product" }
      ]
    },
    { // Nível 3: Verbos de Mercado (Launch, Promote, Compete)
      level: 3,
      questions: [
        { type: 'fill', question: "To ______ a new product is to introduce it to the market. (launch)", answer: "launch" },
        { type: 'mcq', question: "We need to ______ our new service to attract customers. (promote)", options: ["promote", "compete", "provide"], answer: "promote" },
        { type: 'fill', question: "Our company ______ with many others in this market. (compete)", answer: "competes" },
        { type: 'fill', question: "We ______ high-quality services to our clients. (provide)", answer: "provide" },
        { type: 'mcq', question: "To ______ a product means to make it. (manufacture)", options: ["manufacture", "launch", "segment"], answer: "manufacture" },
        { type: 'fill', question: "We ______ our products to many countries. (export)", answer: "export" },
        { type: 'fill', question: "The opposite of 'export' is ______. (import)", answer: "import" },
        { type: 'mcq', question: "The company wants to ______ its business in Asia. (expand)", options: ["expand", "compete", "price"], answer: "expand" }
      ]
    },
    { // Nível 4: Pessoas (Customer, Supplier, Client, Consumer)
      level: 4,
      questions: [
        { type: 'mcq', question: "A person who buys a product or service. (customer)", options: ["customer", "supplier", "staff"], answer: "customer" },
        { type: 'fill', question: "A company that provides parts to another company. (supplier)", answer: "supplier" },
        { type: 'mcq', question: "A person who buys things for their own use. (consumer)", options: ["consumer", "client", "competitor"], answer: "consumer" },
        { type: 'fill', question: "A person who pays for a professional service (e.g., a lawyer). (client)", answer: "client" },
        { type: 'mcq', question: "The person in charge of a team. (manager)", options: ["manager", "customer", "supplier"], answer: "manager" },
        { type: 'fill', question: "The main person in charge of a company (Abbr.). (CEO)", answer: "CEO" },
        { type: 'fill', question: "A person who starts a new business. (entrepreneur)", answer: "entrepreneur" },
        { type: 'mcq', question: "A person who works with you is your ______. (colleague)", options: ["colleague", "client", "consumer"], answer: "colleague" }
      ]
    },
    { // Nível 5: Marketing (Brand, Logo, Advertising)
      level: 5,
      questions: [
        { type: 'fill', question: "The name, term, or symbol of a company (e.g., Nike). (brand)", answer: "brand" },
        { type: 'fill', question: "The symbol of a brand (e.g., the Nike 'swoosh'). (logo)", answer: "logo" },
        { type: 'mcq', question: "TV commercials and online banners are types of ______. (advertising)", options: ["advertising", "brand", "logo"], answer: "advertising" },
        { type: 'fill', question: "A short phrase used in advertising. (slogan)", answer: "slogan" },
        { type: 'mcq', question: "Dividing the market into groups of customers. (segmentation)", options: ["segmentation", "promotion", "competition"], answer: "segmentation" },
        { type: 'fill', question: "A specific group of customers a product is aimed at. (target market)", answer: "target market" },
        { type: 'mcq', question: "Information about what customers want. (market research)", options: ["market research", "slogan", "logo"], answer: "market research" },
        { type: 'fill', question: "The name of a product is its ______. (brand name)", answer: "brand name" }
      ]
    },
    { // Nível 6: Finanças (Price, Cost, Profit, Revenue)
      level: 6,
      questions: [
        { type: 'fill', question: "The money you spend to make a product. (cost)", answer: "cost" },
        { type: 'fill', question: "The money you get when you sell a product. (price)", answer: "price" },
        { type: 'mcq', question: "All the money a company receives. (revenue)", options: ["revenue", "profit", "cost"], answer: "revenue" },
        { type: 'mcq', question: "Revenue minus Cost = ______. (profit)", options: ["profit", "price", "staff"], answer: "profit" },
        { type: 'fill', question: "The opposite of profit is ______. (loss)", answer: "loss" },
        { type: 'fill', question: "The plan for how to spend money. (budget)", answer: "budget" },
        { type: 'mcq', question: "To put money into a business to make more money. (invest)", options: ["invest", "cost", "sell"], answer: "invest" },
        { type: 'fill', question: "A reduction in price. (discount)", answer: "discount" }
      ]
    },
    { // Nível 7: Conceitos de Mercado (Market Share, Niche)
      level: 7,
      questions: [
        { type: 'fill', question: "A company's percentage of total sales in a market. (market share)", answer: "market share" },
        { type: 'mcq', question: "The main office of a company. (headquarters)", options: ["headquarters", "warehouse", "staff"], answer: "headquarters" },
        { type: 'fill', question: "A building for storing goods. (warehouse)", answer: "warehouse" },
        { type: 'mcq', question: "A small, specialized market. (niche market)", options: ["niche market", "supermarket", "headquarters"], answer: "niche market" },
        { type: 'fill', question: "The number of products a company sells. (sales volume)", answer: "sales volume" },
        { type: 'mcq', question: "When a company controls the entire market. (monopoly)", options: ["monopoly", "niche", "merger"], answer: "monopoly" },
        { type: 'fill', question: "When two companies join to become one. (merger)", answer: "merger" },
        { type: 'fill', question: "When one company buys another. (acquisition)", answer: "acquisition" }
      ]
    },
    { // Nível 8: Adjetivos de Negócios
      level: 8,
      questions: [
        { type: 'mcq', question: "A business that makes a lot of money is ______. (profitable)", options: ["profitable", "reliable", "competitive"], answer: "profitable" },
        { type: 'fill', question: "A person you can trust is ______. (reliable)", answer: "reliable" },
        { type: 'mcq', question: "A company that creates new products or ideas. (innovative)", options: ["innovative", "second-hand", "affordable"], answer: "innovative" },
        { type: 'fill', question: "A plan that will likely work is ______. (viable)", answer: "viable" },
        { type: 'mcq', question: "A word to describe a very difficult and competitive market. (cut-throat)", options: ["cut-throat", "reliable", "viable"], answer: "cut-throat" },
        { type: 'fill', question: "A brand that is known by many people is ______. (well-known)", answer: "well-known" },
        { type: 'fill', question: "A product that is modern and uses the latest technology. (state-of-the-art)", answer: "state-of-the-art" },
        { type: 'mcq', question: "A product that works well and doesn't waste energy. (efficient)", options: ["efficient", "profitable", "innovative"], answer: "efficient" }
      ]
    },
    { // Nível 9: Expressões Idiomáticas (Idioms)
      level: 9,
      questions: [
        { type: 'fill', question: "To think of a new idea. (come up with)", answer: "come up with" },
        { type: 'mcq', question: "To start from the beginning. (from scratch)", options: ["from scratch", "cut corners", "red tape"], answer: "from scratch" },
        { type: 'fill', question: "To do something poorly to save time or money. (cut corners)", answer: "cut corners" },
        { type: 'mcq', question: "Complicated official rules and bureaucracy. (red tape)", options: ["red tape", "blue chip", "big picture"], answer: "red tape" },
        { type: 'fill', question: "The general perspective, not the details. (the big picture)", answer: "the big picture" },
        { type: 'fill', question: "To be in a situation where you are not making profit or loss. (break even)", answer: "break even" },
        { type: 'mcq', question: "To be successful and ahead of others. (get ahead)", options: ["get ahead", "break even", "cut corners"], answer: "get ahead" },
        { type: 'fill', question: "To agree on something. (see eye to eye)", answer: "see eye to eye" }
      ]
    },
    { // Nível 10: Revisão Avançada
      level: 10,
      questions: [
        { type: 'mcq', question: "A large company with operations in many countries. (multinational)", options: ["multinational", "monopoly", "start-up"], answer: "multinational" },
        { type: 'fill', question: "A new company, often in technology. (start-up)", answer: "start-up" },
        { type: 'mcq', question: "The process of goods moving from supplier to customer. (supply chain)", options: ["supply chain", "red tape", "market share"], answer: "supply chain" },
        { type: 'fill', question: "The main skills and advantages of a company. (core competencies)", answer: "core competencies" },
        { type: 'mcq', question: "To give a task to an outside company. (outsource)", options: ["outsource", "invest", "launch"], answer: "outsource" },
        { type: 'fill', question: "Money or property used to start a business. (capital)", answer: "capital" },
        { type: 'fill', question: "The unique benefit that makes a product better than competitors. (Unique Selling Proposition)", answer: "Unique Selling Proposition" },
        { type: 'mcq', question: "A safe, low-risk investment or company. (blue chip)", options: ["blue chip", "red tape", "start-up"], answer: "blue chip" }
      ]
    }
  ]
};

// --- ARQUITETURA DO APP (v6) ---
const app = {
  state: {
    currentTopic: null, currentLevel: 0, currentQuestions: [],
    progress: { presentPerfect: { highestLevel: 1, scores: [] }, comparatives: { highestLevel: 1, scores: [] }, vocabulary: { highestLevel: 1, scores: [] }},
    quizSubmitted: false
  },
  elements: {
    screens: document.querySelectorAll('.screen'), homeScreen: document.getElementById('screen-home'), levelsScreen: document.getElementById('screen-levels'), quizScreen: document.getElementById('screen-quiz'), historyScreen: document.getElementById('screen-history'), levelsTitle: document.getElementById('levels-title'), levelsGrid: document.getElementById('levels-grid'), quizTitle: document.getElementById('quiz-title'), quizContainer: document.getElementById('quiz-container'), historyContainer: document.getElementById('history-container'), resultsModal: document.getElementById('results-modal'), resultsModalContent: document.getElementById('results-modal-content'), resultsIcon: document.getElementById('results-icon-container'), resultsTitle: document.getElementById('results-title'), resultsScore: document.getElementById('results-score'), resultsMessage: document.getElementById('results-message'), submitQuizBtn: document.getElementById('submit-quiz-btn'), backToLevelsBtn: document.getElementById('back-to-levels-btn'),
  },
  init() {
    this.loadProgress(); this.renderHomeScreen(); this.showScreen('screen-home');
  },
  showScreen(screenId) {
    this.elements.screens.forEach(s => s.classList.remove('active')); const screen = document.getElementById(screenId); if (screen) { screen.classList.add('active'); } window.scrollTo(0, 0);
  },
  goHome() {
    this.state.currentTopic = null; this.renderHomeScreen(); this.showScreen('screen-home');
  },
  backToLevels() {
    if (this.state.currentTopic) { this.renderLevelScreen(); this.showScreen('screen-levels'); } else { this.goHome(); }
  },
  selectTopic(topicId) {
    this.state.currentTopic = topicId; this.renderLevelScreen(); this.showScreen('screen-levels');
  },
  startQuiz(levelNum) {
    if (!this.state.currentTopic) return;
    const topicData = questionBank[this.state.currentTopic];
    const levelData = topicData.find(l => l.level === levelNum);
    if (!levelData || !levelData.questions || levelData.questions.length === 0) { console.error(`Dados do Nível ${levelNum} para ${this.state.currentTopic} não encontrados.`); return; }
    this.state.currentLevel = levelNum; this.state.quizSubmitted = false;
    const shuffled = [...levelData.questions].sort(() => 0.5 - Math.random());
    this.state.currentQuestions = shuffled.slice(0, Math.min(8, shuffled.length)); // Garante no máx 8
    this.renderQuiz(); this.showScreen('screen-quiz');
  },
  renderHomeScreen() {
    for (const topicId in this.state.progress) { const progressData = this.state.progress[topicId]; const card = document.getElementById(`topic-card-${topicId}`); if (card) { const progressBar = card.querySelector('.progress-bar'); const highestLevel = progressData.highestLevel || 1; const progressPercent = Math.max(0, (highestLevel - 1) / 10) * 100; progressBar.style.width = `${progressPercent}%`; }}
  },
  renderLevelScreen() {
    const topicId = this.state.currentTopic; if (!topicId || !this.state.progress[topicId]) { this.goHome(); return; } const progressData = this.state.progress[topicId]; const topicDetails = { presentPerfect: "Present Perfect", comparatives: "Comparatives", vocabulary: "Competition Vocab" }; this.elements.levelsTitle.textContent = `Níveis: ${topicDetails[topicId]}`; this.elements.levelsGrid.innerHTML = ''; for (let i = 1; i <= 10; i++) { const highestLevel = progressData.highestLevel || 1; const isUnlocked = i <= highestLevel; let buttonHtml; const levelExists = questionBank[topicId]?.some(levelData => levelData.level === i && levelData.questions && levelData.questions.length > 0); if (isUnlocked) { if (levelExists) { buttonHtml = `<button onclick="app.startQuiz(${i})" class="level-btn flex flex-col items-center justify-center p-4 h-28 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all transform hover:scale-105"><span class="text-3xl font-bold">${i}</span><span class="text-sm font-medium">Nível ${i}</span></button>`; } else { buttonHtml = `<div class="level-btn-locked flex flex-col items-center justify-center p-4 h-28 bg-yellow-700 text-yellow-100 rounded-lg shadow-md cursor-not-allowed"><svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg><span class="text-sm font-medium mt-1">Nível ${i} (Breve)</span></div>`; } } else { buttonHtml = `<div class="level-btn-locked flex flex-col items-center justify-center p-4 h-28 bg-gray-700 text-gray-500 rounded-lg shadow-md cursor-not-allowed"><svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg><span class="text-sm font-medium mt-1">Nível ${i}</span></div>`; } this.elements.levelsGrid.innerHTML += buttonHtml; }
  },

  // CORRIGIDO (v5/v6): Lida com separadores " / "
  renderQuiz() {
    const topicDetails = { presentPerfect: "Present Perfect", comparatives: "Comparatives", vocabulary: "Competition Vocab" };
    this.elements.quizTitle.textContent = `${topicDetails[this.state.currentTopic]} - Nível ${this.state.currentLevel}`;
    this.elements.quizContainer.innerHTML = '';

    this.state.currentQuestions.forEach((q, index) => {
      const answerSeparator = q.answer.includes('/') ? ' / ' : ' ';
      let questionHtml = `<div class="question-item py-6 border-b border-gray-700 last:border-b-0" data-answer="${q.answer}" data-separator="${answerSeparator}">`;

      if (q.type === 'mcq') {
        questionHtml += `
                        <label class="block text-lg font-medium text-gray-200 mb-4">${index + 1}. ${q.question}</label>
                        <select class="quiz-input w-full p-3 bg-gray-700 border border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-100">
                            <option value="">Selecione...</option>
                            ${q.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                        </select>
                    `;
      } else if (q.type === 'fill') {
        let questionText = q.question;
        const hintMatch = questionText.match(/\(([^)]+)\)/);
        const hint = hintMatch ? `<span class="verb-hint">(${hintMatch[1]})</span>` : '';
        questionText = questionText.replace(/\s*\([^)]+\)\s*$/, '');

        let inputIndex = 0;
        questionText = questionText.replace(/______/g, () => {
          inputIndex++;
          return `<input type="text" class="quiz-input fill-input" data-part-index="${inputIndex - 1}" placeholder="..." autocomplete="off" autocorrect="off" spellcheck="false">`;
        });

        questionHtml += `
                        <label class="block text-lg font-medium text-gray-200 mb-2">${index + 1}. ${questionText} ${hint}</label>
                    `;
      }

      questionHtml += `<div class="feedback-text text-sm mt-2 font-medium"></div></div>`;
      this.elements.quizContainer.innerHTML += questionHtml;
    });

    this.elements.submitQuizBtn.classList.remove('hidden');
    this.elements.backToLevelsBtn.classList.add('hidden');
  },

  // CORRIGIDO (v5/v6): Lida com separadores " / "
  submitQuiz() {
    if (this.state.quizSubmitted) return;

    const questionItems = this.elements.quizContainer.querySelectorAll('.question-item');
    let correctCount = 0;

    questionItems.forEach((item) => {
      const correctAnswer = item.dataset.answer.toLowerCase().trim();
      const inputs = item.querySelectorAll('.quiz-input');
      const feedbackEl = item.querySelector('.feedback-text');
      let userAnswer = '';
      let isCorrect = false;

      inputs.forEach(input => {
        input.classList.remove('correct', 'incorrect');
        input.disabled = true;
      });

      if (inputs.length === 1 && inputs[0].tagName === 'SELECT') { // Caso MCQ
        userAnswer = inputs[0].value.toLowerCase().trim();
        isCorrect = userAnswer === correctAnswer;
      } else if (inputs.length > 0) { // Caso Fill-in (um ou mais campos)
        const separator = item.dataset.separator || ' ';
        const collectedAnswers = [];

        inputs.forEach(input => {
          const index = input.dataset.partIndex ? parseInt(input.dataset.partIndex) : collectedAnswers.length;
          collectedAnswers[index] = input.value.toLowerCase().trim();
        });

        userAnswer = collectedAnswers.join(separator);
        isCorrect = userAnswer === correctAnswer;
      }


      if (isCorrect) {
        correctCount++;
        inputs.forEach(input => input.classList.add('correct'));
        feedbackEl.textContent = '✓ Correto!';
        feedbackEl.className = 'feedback-text text-sm mt-2 font-medium text-green-400';
      } else {
        inputs.forEach(input => input.classList.add('incorrect'));
        feedbackEl.textContent = `✗ Incorreto. Resposta correta: "${item.dataset.answer}"`;
        feedbackEl.className = 'feedback-text text-sm mt-2 font-medium text-red-400';
      }
    });

    const totalQuestions = this.state.currentQuestions.length;
    const score = Math.round((correctCount / totalQuestions) * 100);

    this.updateProgress(score);

    setTimeout(() => { this.showResultsModal(score, correctCount, totalQuestions); }, 500);

    this.elements.submitQuizBtn.classList.add('hidden');
    this.elements.backToLevelsBtn.classList.remove('hidden');
    this.state.quizSubmitted = true;
  },

  showResultsModal(score, correctCount, totalQuestions) {
    const passThreshold = 80; const isPass = score >= passThreshold; let title, message, iconHtml; if (isPass) { title = "Parabéns!"; message = this.state.currentLevel < 10 ? (questionBank[this.state.currentTopic]?.some(l => l.level === this.state.currentLevel + 1) ? `Você desbloqueou o Nível ${this.state.currentLevel + 1}!` : "Nível concluído! Próximo nível em breve.") : `Todos os níveis concluídos!`; iconHtml = `<svg xmlns="http://www.w3.org/2000/svg" class="h-20 w-20 text-green-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`; } else { title = "Continue Tentando!"; message = `Você precisa de ${passThreshold}% para desbloquear o próximo nível. Revise e tente novamente!`; iconHtml = `<svg xmlns="http://www.w3.org/2000/svg" class="h-20 w-20 text-yellow-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`; } this.elements.resultsIcon.innerHTML = iconHtml; this.elements.resultsTitle.textContent = title; this.elements.resultsScore.textContent = `${score}%`; this.elements.resultsScore.className = `text-5xl font-bold mb-4 ${isPass ? 'text-green-400' : 'text-yellow-400'}`; this.elements.resultsMessage.textContent = `Acertos: ${correctCount} de ${totalQuestions}. ${message}`; this.elements.resultsModal.classList.add('active'); requestAnimationFrame(() => { this.elements.resultsModalContent.classList.remove('scale-95', 'opacity-0'); this.elements.resultsModalContent.classList.add('scale-100', 'opacity-100'); });
  },
  closeResultsModal() {
    this.elements.resultsModalContent.classList.add('scale-95', 'opacity-0'); setTimeout(() => { this.elements.resultsModal.classList.remove('active'); this.elements.resultsModalContent.classList.remove('scale-100', 'opacity-100'); }, 300);
  },
  updateProgress(score) {
    const topic = this.state.currentTopic; const level = this.state.currentLevel; if (!topic || !this.state.progress[topic]) return; const progressData = this.state.progress[topic]; const passThreshold = 80; progressData.scores.push({ level: level, score: score, date: new Date().toISOString() }); if (score >= passThreshold && level === progressData.highestLevel && level < 10) { const nextLevelExists = questionBank[topic]?.some(levelData => levelData.level === level + 1 && levelData.questions && levelData.questions.length > 0); if (nextLevelExists) { progressData.highestLevel++; } } progressData.highestLevel = Math.max(1, progressData.highestLevel || 1); this.saveProgress();
  },
  showHistory() {
    this.elements.historyContainer.innerHTML = ''; const allProgress = this.state.progress; let historyHtml = '<div class="space-y-6">'; let hasHistory = false; for (const topicId in allProgress) { const topicDetails = { presentPerfect: "Present Perfect", comparatives: "Comparatives", vocabulary: "Competition Vocab" }; const progressData = allProgress[topicId]; historyHtml += `<div class="bg-gray-700 p-4 rounded-lg shadow-md"><h3 class="text-xl font-semibold text-white mb-3 border-b border-gray-600 pb-2">${topicDetails[topicId]}</h3>`; if (!progressData.scores || progressData.scores.length === 0) { historyHtml += `<p class="text-gray-400 italic">Nenhuma tentativa registrada.</p>`; } else { hasHistory = true; historyHtml += '<ul class="space-y-2">'; const recentScores = [...progressData.scores].reverse().slice(0, 5); recentScores.forEach(s => { const date = new Date(s.date).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'}); const scoreColor = s.score >= 80 ? 'text-green-400' : 'text-yellow-400'; historyHtml += `<li class="flex justify-between items-center text-gray-300 text-sm sm:text-base"><span>Nível ${s.level} <span class="text-xs text-gray-500 ml-1">(${date})</span></span><span class="font-bold ${scoreColor}">${s.score}%</span></li>`; }); historyHtml += '</ul>'; if (progressData.scores.length > 5) { historyHtml += `<p class="text-xs text-gray-500 mt-2 text-right">Mostrando as 5 tentativas mais recentes.</p>`; } } historyHtml += '</div>'; } if (!hasHistory) { historyHtml = `<p class="text-center text-gray-400 italic text-lg mt-10">Você ainda não completou nenhum nível.</p>`; } historyHtml += '</div>'; this.elements.historyContainer.innerHTML = historyHtml; this.showScreen('screen-history');
  },
  saveProgress() {
    try { localStorage.setItem('inglêsIvProProgress', JSON.stringify(this.state.progress)); } catch (e) { console.error("Erro ao salvar progresso:", e); }
  },
  loadProgress() {
    let savedProgress = null; try { savedProgress = localStorage.getItem('inglêsIvProProgress'); if (savedProgress) { const parsedProgress = JSON.parse(savedProgress); if (parsedProgress.presentPerfect && parsedProgress.comparatives && parsedProgress.vocabulary) { for(const topic in parsedProgress){ parsedProgress[topic].highestLevel = Math.max(1, parsedProgress[topic].highestLevel || 1); parsedProgress[topic].scores = Array.isArray(parsedProgress[topic].scores) ? parsedProgress[topic].scores : []; } this.state.progress = parsedProgress; } else { this.resetProgress(); } } else { this.saveProgress(); } } catch (e) { console.error("Erro ao carregar progresso:", e); this.resetProgress(); }
  },
  resetProgress() {
    console.warn("Resetando progresso."); this.state.progress = { presentPerfect: { highestLevel: 1, scores: [] }, comparatives: { highestLevel: 1, scores: [] }, vocabulary: { highestLevel: 1, scores: [] }}; this.saveProgress(); this.renderHomeScreen();
  }
};

// --- Inicia o App ---
document.addEventListener('DOMContentLoaded', () => { app.init(); });
