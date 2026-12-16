/* More content: nine new topics written for JINtelligence.
   Science: Electricity and Circuits, Light and Sound, Atoms and the Periodic Table, Acids and Bases.
   English: Media and Visual Texts, Themes and Text Analysis.
   History: Ancient Rome, The Industrial Revolution.  Geography: Sustainability and Resources.
   Each has a lesson summary, three worked examples and 12 questions across the three difficulties.
   Adds to SCIENCE_TOPICS / ENGLISH_TOPICS / HISTORY_TOPICS / GEOGRAPHY_TOPICS, so it loads after those files and before app.js. */
(function () {
  const mix = (arr, seed) => {
    let x = [...seed].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 17);
    const out = [...arr];
    const rnd = () => { x = (x + 0x6d2b79f5) >>> 0; let t = Math.imul(x ^ (x >>> 15), 1 | x); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  };
  // The correct answer is always the first option listed; it is shuffled into place.
  const mc = (d, prompt, options, explanation) => ({ d, prompt, options: mix(options, prompt), answer: options[0], answerType: "text", explanation });
  const num = (d, prompt, answer, explanation) => ({ d, prompt, answer, explanation });
  const order = (d, prompt, items, first, last, explanation) => ({ d, prompt, visual: { type: "order", items, first, last }, explanation });
  const topic = (id, name, icon, info, list) => ({
    id, name, icon, ...info,
    questions: list.map((item, i) => {
      const { d, ...rest } = item;
      const out = { id: `${id}-${i + 1}`, difficulty: d, ...rest };
      if (isVisualInput(out)) out.answer = visualAnswerText(out);
      return out;
    }),
  });

  // ============================================================ SCIENCE
  SCIENCE_TOPICS.push(
    topic("sci-electricity", "Electricity and Circuits", "⚡", {
      blurb: "Current, voltage and resistance, series and parallel circuits, conductors and insulators, and the equation V = I × R.",
      recap: "Electric current is a flow of charge around a complete (closed) circuit. A cell or battery pushes the charge (voltage), components like bulbs resist it (resistance), and current is measured in amps. In a series circuit there is one path; in a parallel circuit there are branches.",
      example: "The lights in a house are wired in parallel, so one bulb blowing does not turn off all the others.",
      workedExample: {
        1: { question: "Which of these is a conductor: copper, rubber or plastic?", walkthrough: "Copper. Metals have electrons that can move freely, so they let current flow. Rubber and plastic are insulators." },
        2: { question: "In a series circuit with three bulbs, one bulb breaks. What happens to the other two?", walkthrough: "They go out. In a series circuit there is only one path, so a break anywhere stops the current everywhere." },
        3: { question: "A circuit has a resistance of 5 Ω and a current of 2 A. What is the voltage?", walkthrough: "V = I × R = 2 × 5 = 10 V." },
      },
    }, [
      mc(1, "What do we call a complete loop that lets electric current flow?", ["A closed circuit", "An open circuit", "A short wire", "An insulator"], "Current can only flow when the circuit is a complete, closed loop."),
      mc(1, "Which of these materials is a good electrical conductor?", ["Copper", "Rubber", "Plastic", "Glass"], "Metals such as copper have free-moving electrons, so they conduct electricity well."),
      mc(1, "In what unit is electric current measured?", ["Amperes (amps)", "Volts", "Ohms", "Watts"], "Current is measured in amperes, shortened to amps (A)."),
      mc(1, "Which component supplies the energy that pushes current around a circuit?", ["A cell or battery", "A switch", "A bulb", "A wire"], "A cell or battery provides the electrical energy (voltage) for the circuit."),
      mc(2, "In a parallel circuit, one bulb on a branch breaks. What happens to the bulbs on the other branches?", ["They stay on", "They all go out", "They get dimmer", "They get brighter and then break"], "Each branch is its own complete path, so the other branches keep working."),
      mc(2, "Which instrument measures electric current?", ["An ammeter", "A voltmeter", "A thermometer", "A barometer"], "An ammeter is connected in series to measure current. A voltmeter measures voltage."),
      mc(2, "In what unit is voltage measured?", ["Volts", "Amps", "Ohms", "Joules"], "Voltage (electrical push) is measured in volts (V)."),
      mc(2, "Two identical 1.5 V cells are connected one after the other in series. What is the total voltage?", ["3 V", "1.5 V", "0.75 V", "2.25 V"], "In series the voltages add: 1.5 + 1.5 = 3 V."),
      num(3, "A circuit has a resistance of 4 Ω and a current of 3 A. What is the voltage, in volts? (V = I × R)", 12, "V = I × R = 3 × 4 = 12 V."),
      num(3, "A 12 V battery is connected to a 6 Ω resistor. What is the current, in amps? (I = V ÷ R)", 2, "I = V ÷ R = 12 ÷ 6 = 2 A."),
      mc(3, "Why do metals conduct electricity well?", ["They contain electrons that can move freely", "They contain no atoms", "They are always cold", "They are very heavy"], "The outer electrons in metals are free to move, carrying charge through the material."),
      mc(3, "What is the job of a fuse or circuit breaker in a house?", ["To cut the power if the current gets dangerously high", "To make the current stronger", "To store electricity", "To measure the voltage"], "A fuse melts, or a circuit breaker switches off, when too much current flows, preventing overheating and fires."),
    ]),

    topic("sci-light-sound", "Light and Sound", "🔊", {
      blurb: "How light reflects and refracts, how a prism makes a rainbow, and how sound waves travel, with pitch, loudness and the speed of sound.",
      recap: "Light and sound both travel as waves, but light can travel through empty space and sound cannot. Light reflects off surfaces and bends (refracts) when it moves between materials. Sound is a vibration: its pitch depends on frequency and its loudness on amplitude.",
      example: "You see lightning before you hear thunder because light travels almost a million times faster than sound.",
      workedExample: {
        1: { question: "Why can't sound travel through space?", walkthrough: "Sound is a vibration that has to pass through particles. Space is a vacuum with almost no particles, so there is nothing to carry the vibration." },
        2: { question: "A high-pitched sound has a high what?", walkthrough: "Frequency. More vibrations each second means a higher pitch. A louder sound has a bigger amplitude." },
        3: { question: "You hear thunder 3 seconds after the flash. If sound travels 340 m/s, how far away is the lightning?", walkthrough: "Distance = speed × time = 340 × 3 = 1020 m. (The light reaches you almost instantly, so we ignore it.)" },
      },
    }, [
      mc(1, "Which of these cannot travel through a vacuum?", ["Sound", "Light", "Radio waves", "Sunlight"], "Sound needs particles to vibrate. Light does not, which is why sunlight reaches Earth through space."),
      mc(1, "What happens when light hits a mirror?", ["It reflects (bounces off)", "It is absorbed completely", "It turns into sound", "It speeds up to double"], "A smooth, shiny surface like a mirror reflects light."),
      mc(1, "The pitch of a sound depends on its…", ["Frequency", "Amplitude", "Speed", "Colour"], "Higher frequency means a higher pitch."),
      mc(1, "Which travels faster?", ["Light", "Sound", "They travel at the same speed", "It depends on the weather"], "Light travels about 300 000 000 m/s, far faster than sound at about 340 m/s in air."),
      mc(2, "The loudness of a sound depends on its…", ["Amplitude", "Frequency", "Wavelength only", "Colour"], "A bigger amplitude (larger vibrations) means a louder sound."),
      mc(2, "The law of reflection says the angle of incidence is equal to the…", ["Angle of reflection", "Angle of refraction", "Critical angle", "Angle of the mirror"], "Light bounces off a mirror at the same angle it arrived, measured from the normal."),
      mc(2, "What is refraction?", ["The bending of light as it passes from one material into another", "Light bouncing off a surface", "Light being absorbed", "Light splitting into sound"], "Light changes speed when it enters a different material, such as air to water, and this makes it change direction."),
      mc(2, "A prism splits white light into a spectrum. Which colour bends the most?", ["Violet", "Red", "Green", "Yellow"], "Violet light bends the most and red the least, which is why red is on the outside edge of a rainbow."),
      num(3, "Lightning flashes and you hear the thunder 3 seconds later. Sound travels 340 m/s. How far away, in metres, is the lightning?", 1020, "Distance = speed × time = 340 × 3 = 1020 m."),
      mc(3, "In which type of material does sound normally travel fastest?", ["Solids", "Liquids", "Gases", "A vacuum"], "Particles in a solid are packed tightly, so vibrations pass between them quickly."),
      mc(3, "Frosted bathroom glass lets light through but you cannot see clearly through it. It is…", ["Translucent", "Transparent", "Opaque", "Luminous"], "Translucent materials let some light through but scatter it, so images are blurred."),
      mc(3, "An echo is caused by…", ["Sound reflecting off a hard surface", "Sound being absorbed by soft walls", "Sound refracting in air", "Light reflecting off the ground"], "An echo is a reflected sound wave arriving back at your ears a moment after the original."),
    ]),

    topic("sci-atoms", "Atoms and the Periodic Table", "⚛️", {
      blurb: "Protons, neutrons and electrons, atomic number and mass number, electron shells, and how the periodic table is organised.",
      recap: "Everything is made of atoms. An atom has a nucleus of protons (positive) and neutrons (no charge), with electrons (negative) in shells around it. The number of protons is the atomic number and identifies the element. The periodic table arranges elements by atomic number, in groups (columns) and periods (rows).",
      example: "Sodium has 11 protons, so its atomic number is 11. A neutral sodium atom also has 11 electrons.",
      workedExample: {
        1: { question: "Which particle in an atom has a negative charge?", walkthrough: "The electron. Protons are positive and neutrons have no charge." },
        2: { question: "An atom has 17 protons and 18 neutrons. What is its mass number?", walkthrough: "Mass number = protons + neutrons = 17 + 18 = 35." },
        3: { question: "An atom has atomic number 11 and mass number 23. How many neutrons does it have?", walkthrough: "Neutrons = mass number − atomic number = 23 − 11 = 12." },
      },
    }, [
      mc(1, "What is the smallest unit of an element that still has the properties of that element?", ["An atom", "A molecule", "A cell", "A compound"], "Atoms are the building blocks of elements."),
      mc(1, "Which particle has a negative charge?", ["Electron", "Proton", "Neutron", "Nucleus"], "Electrons are negative, protons positive and neutrons neutral."),
      mc(1, "Where in an atom are the protons found?", ["In the nucleus", "In the outer shells", "Outside the atom", "In the electron cloud"], "Protons and neutrons are packed together in the nucleus at the centre."),
      mc(1, "The atomic number of an element is the number of…", ["Protons", "Neutrons", "Electrons plus neutrons", "Shells"], "The number of protons defines which element an atom is."),
      mc(2, "An atom with 6 protons is which element?", ["Carbon", "Oxygen", "Nitrogen", "Helium"], "Carbon has atomic number 6."),
      num(2, "A neutral atom has 11 protons. How many electrons does it have?", 11, "A neutral atom has equal numbers of protons and electrons, so 11."),
      num(2, "An atom has 17 protons and 18 neutrons. What is its mass number?", 35, "Mass number = 17 + 18 = 35."),
      mc(2, "In the periodic table, the vertical columns are called…", ["Groups", "Periods", "Shells", "Isotopes"], "Columns are groups (elements in a group behave similarly) and rows are periods."),
      num(3, "An atom has atomic number 11 and mass number 23. How many neutrons does it have?", 12, "Neutrons = 23 − 11 = 12."),
      num(3, "The first electron shell can hold a maximum of how many electrons?", 2, "The first shell holds up to 2 electrons, the second up to 8."),
      mc(3, "The elements in Group 1 (such as lithium, sodium and potassium) are called…", ["Alkali metals", "Noble gases", "Halogens", "Transition metals"], "The alkali metals are soft, very reactive metals."),
      mc(3, "Water (H₂O) is an example of a…", ["Compound", "Element", "Mixture", "Atom"], "A compound is made of different elements chemically joined, here hydrogen and oxygen."),
    ]),

    topic("sci-acids", "Acids, Bases and Reactions", "🧪", {
      blurb: "The pH scale, indicators, neutralisation, and what happens when acids react with metals and carbonates.",
      recap: "Acids have a pH below 7, bases have a pH above 7, and pH 7 is neutral. Indicators change colour to show pH. When an acid reacts with a base it is neutralised, making a salt and water. Acids also react with metals (making hydrogen) and with carbonates (making carbon dioxide).",
      example: "Antacid tablets contain a base that neutralises extra acid in your stomach.",
      workedExample: {
        1: { question: "A solution has a pH of 3. Is it acidic, neutral or alkaline?", walkthrough: "Acidic, because its pH is below 7." },
        2: { question: "What are the products when hydrochloric acid reacts with sodium hydroxide?", walkthrough: "Neutralisation: acid + base → salt + water. Here that is sodium chloride and water." },
        3: { question: "Each step down the pH scale is 10 times more acidic. How many times more acidic is pH 3 than pH 5?", walkthrough: "Two steps, so 10 × 10 = 100 times more acidic." },
      },
    }, [
      mc(1, "A solution has a pH of 3. It is…", ["Acidic", "Neutral", "Alkaline", "A salt"], "pH below 7 is acidic."),
      mc(1, "What is the pH of a neutral solution such as pure water?", ["7", "0", "14", "1"], "pH 7 is neutral."),
      mc(1, "Which of these household items contains an acid?", ["Vinegar", "Baking soda", "Soap", "Bleach"], "Vinegar contains ethanoic (acetic) acid."),
      mc(1, "What does blue litmus paper do in an acid?", ["Turns red", "Turns green", "Stays blue and turns white", "Turns purple"], "Blue litmus turns red in acid and red litmus turns blue in alkali."),
      mc(2, "Acid + base → ?", ["Salt + water", "Hydrogen + salt", "Carbon dioxide + water", "Metal + water"], "This is neutralisation."),
      mc(2, "Hydrochloric acid reacts with sodium hydroxide. Which salt forms?", ["Sodium chloride", "Sodium hydroxide", "Hydrogen chloride", "Sodium oxide"], "Hydrochloric acid gives chloride salts, and sodium hydroxide gives sodium salts, so sodium chloride forms."),
      mc(2, "Which gas is made when an acid reacts with a metal such as magnesium?", ["Hydrogen", "Oxygen", "Carbon dioxide", "Nitrogen"], "Acid + metal → salt + hydrogen. Hydrogen burns with a squeaky pop."),
      mc(2, "Which gas turns limewater cloudy (milky)?", ["Carbon dioxide", "Hydrogen", "Oxygen", "Methane"], "Limewater is the standard test for carbon dioxide."),
      num(3, "How many times more acidic is a solution of pH 3 than one of pH 5?", 100, "Each pH step is a factor of 10. Two steps = 10 × 10 = 100."),
      mc(3, "Alkalis are best described as…", ["Bases that dissolve in water", "Acids that are very weak", "Salts that dissolve in acid", "Metals that react with water"], "An alkali is a base that dissolves in water."),
      mc(3, "Why might a person take an antacid tablet for indigestion?", ["It neutralises extra stomach acid", "It adds more acid to the stomach", "It kills all the bacteria in food", "It turns acid into a metal"], "Antacids contain bases that neutralise excess hydrochloric acid in the stomach."),
      mc(3, "Acid + carbonate → salt + water + ?", ["Carbon dioxide", "Hydrogen", "Oxygen", "Nitrogen"], "This is why vinegar fizzes when poured on baking soda or chalk."),
    ]),
  );

  // ============================================================ ENGLISH
  ENGLISH_TOPICS.push(
    topic("eng-media", "Media and Visual Texts", "📺", {
      blurb: "How advertisements, posters, news and websites use images, words and design to inform and persuade us, and how to check whether a source can be trusted.",
      recap: "Media texts mix words, images, colour and layout to get a message across. The creator chooses each part on purpose to appeal to a target audience. Good readers ask who made it, who it is for, and what they want us to think or do.",
      example: "A fast-food ad uses bright warm colours and close-ups of food to make it look delicious and tempting.",
      workedExample: {
        1: { question: "What is the main purpose of most advertisements?", walkthrough: "To persuade the audience to buy a product, use a service or support an idea." },
        2: { question: "What does a low-angle camera shot usually make the subject look like?", walkthrough: "Powerful or important, because we are looking up at them." },
        3: { question: "How can you tell if a news website is reliable?", walkthrough: "Check who wrote it and why, look for evidence and named sources, and see whether other trusted sources report the same thing." },
      },
    }, [
      mc(1, "What is the main purpose of most advertisements?", ["To persuade people to buy or do something", "To teach a school subject", "To tell a bedtime story", "To record the weather"], "Ads aim to persuade."),
      mc(1, "A target audience is…", ["The group of people a text is aimed at", "The person who wrote the text", "The place where the text is printed", "The size of the page"], "Creators choose language and images to suit their target audience."),
      mc(1, "A slogan is…", ["A short, catchy phrase that is easy to remember", "A long news story", "A type of camera shot", "A list of facts"], "Slogans such as 'Just do it' are designed to stick in your mind."),
      mc(1, "The big words at the top of a news article are called the…", ["Headline", "Caption", "Byline", "Footnote"], "The headline grabs attention and sums up the story."),
      mc(2, "What does a close-up shot usually show?", ["Detail or emotion", "A wide landscape", "A crowd from far away", "The whole building"], "Close-ups let us see faces or objects clearly and feel what a character feels."),
      mc(2, "A low-angle shot (looking up at a subject) usually makes the subject seem…", ["Powerful or important", "Small and weak", "Funny", "Far away"], "Looking up at someone gives them power and authority."),
      mc(2, "What is bias in a media text?", ["Presenting one side unfairly", "Using lots of pictures", "Having a long headline", "Being written by a student"], "A biased text favours one point of view and leaves out or twists others."),
      mc(2, "A caption is…", ["Words that explain a photo or image", "The title of a book", "A type of colour", "The author's name"], "Captions tell the reader what an image shows."),
      mc(3, "Which headline uses the most emotive (feeling-driven) language?", ["Shocking disaster destroys hundreds of families", "Council approves new bus timetable", "Library opens on Saturdays", "Local team plays on Friday"], "Words like 'shocking', 'disaster' and 'destroys' are chosen to stir strong emotions."),
      mc(3, "You find a surprising claim online. What is the best first step to check it?", ["See who published it and whether trusted sources agree", "Share it straight away", "Believe it if it has many likes", "Check only the headline"], "Checking the source and cross-checking other reliable sources is the best test of accuracy."),
      mc(3, "In a poster, the person or object in the foreground is usually…", ["The main focus the creator wants you to notice", "Not important", "The background", "Hidden on purpose"], "Foreground placement draws the viewer's eye to the most important part."),
      mc(3, "Why might an advertisement use a famous person?", ["Audiences trust and want to be like them, so they may buy the product", "Because famous people are always experts", "To make the ad cheaper", "To make the product work better"], "This is a persuasive technique called a celebrity endorsement."),
    ]),

    topic("eng-themes", "Themes and Text Analysis", "🎭", {
      blurb: "Themes, symbols, foreshadowing, irony, tone and mood, and how to write a PEEL paragraph that proves your point.",
      recap: "A theme is a big idea or message that runs through a text, such as friendship, courage or the cost of greed. Writers build themes with characters, plot, symbols and language. When you analyse a text you make a point, back it up with evidence from the text and explain how it supports your point.",
      example: "In a story where a lonely character is saved by a stranger's kindness, a theme might be 'kindness can change a life'.",
      workedExample: {
        1: { question: "What is a theme?", walkthrough: "A central message or big idea in a text, which can usually be stated as a short sentence, like 'honesty matters'." },
        2: { question: "A story shows a dark cloud over the village just before the flood. What technique is this?", walkthrough: "Foreshadowing: a hint about something that will happen later." },
        3: { question: "What does PEEL stand for?", walkthrough: "Point, Evidence, Explain, Link. State your point, quote evidence, explain how it proves the point, and link back to the question." },
      },
    }, [
      mc(1, "A theme in a text is…", ["A central message or idea", "The first sentence", "The title of the book", "The name of the author"], "Themes are big ideas like courage, family or fairness."),
      mc(1, "The protagonist of a story is…", ["The main character", "The villain", "The narrator's friend", "The setting"], "The protagonist is the central character we follow."),
      mc(1, "The antagonist is…", ["The character or force that opposes the protagonist", "The hero's best friend", "The author", "The narrator"], "The antagonist creates the main conflict."),
      mc(1, "The setting of a story is…", ["Where and when it takes place", "How it ends", "Who tells it", "What the title means"], "Setting is the place and time of the story."),
      mc(2, "Which of these is most likely a theme?", ["Friendship is worth more than winning", "A boy named Sam plays soccer", "The story takes place in Melbourne", "The game lasts 90 minutes"], "A theme is a message about life, not just a detail of the plot or setting."),
      mc(2, "A dove is often used in stories to symbolise…", ["Peace", "Danger", "Greed", "Speed"], "A symbol is an object that stands for a bigger idea."),
      mc(2, "Foreshadowing is when the writer…", ["Gives hints about what will happen later", "Repeats the same word", "Describes the setting in detail", "Ends the story early"], "Hints like ominous weather build suspense."),
      mc(2, "Irony is when…", ["What happens is the opposite of what was expected", "The writer uses a rhyme", "A character tells the story", "Events are in order"], "A fire station burning down is an example of situational irony."),
      mc(3, "The 'tone' of a text is…", ["The writer's attitude towards the subject", "The volume of the narrator's voice", "The number of characters", "The length of the sentences"], "Tone could be serious, humorous, bitter or hopeful. Mood is how the reader feels."),
      mc(3, "In a PEEL paragraph, what does the second E stand for?", ["Explain", "Evidence", "End", "Extend"], "PEEL: Point, Evidence, Explain, Link."),
      mc(3, "An inference is…", ["A conclusion you reach using clues in the text", "A word that rhymes", "A summary of the whole book", "A direct quote"], "Inferences are 'reading between the lines'."),
      mc(3, "Which is the strongest 'Point' sentence for an essay about courage in a novel?", ["The author shows that true courage means acting despite fear.", "The main character is called Maya.", "Courage is a word.", "The book has twelve chapters."], "A strong point makes a clear, arguable claim that answers the question."),
    ]),
  );

  // ============================================================ HISTORY
  HISTORY_TOPICS.push(
    topic("hist-rome", "Ancient Rome", "🏛️", {
      blurb: "From a city on the Tiber to a huge empire: the Republic and the Senate, Julius Caesar, the first emperor Augustus, Roman roads and aqueducts, and daily life.",
      recap: "Rome began as a small city in Italy and, over centuries, grew into one of the biggest empires in the ancient world. At first it was a republic run by elected leaders and the Senate. After a period of civil wars, Augustus became the first emperor in 27 BC. Strong armies, roads and engineering held the empire together.",
      example: "Roman aqueducts carried fresh water into cities, and some are still standing today.",
      workedExample: {
        1: { question: "In which present-day country is Rome?", walkthrough: "Italy. Rome is the capital of modern Italy." },
        2: { question: "Who became the first Roman emperor?", walkthrough: "Augustus (Julius Caesar's adopted heir) became the first emperor in 27 BC." },
        3: { question: "What is the Roman numeral XIV in our number system?", walkthrough: "X = 10, IV = 4, so XIV = 14." },
      },
    }, [
      mc(1, "In which present-day country is the city of Rome?", ["Italy", "Greece", "Egypt", "France"], "Rome is the capital of modern Italy."),
      mc(1, "What was the Colosseum used for?", ["Gladiator fights and public entertainment", "Storing grain", "Growing crops", "Teaching children"], "The Colosseum was a huge amphitheatre for games and shows."),
      mc(1, "What language did the ancient Romans speak?", ["Latin", "Greek", "Egyptian", "Hebrew"], "Latin is the ancestor of languages like Italian, Spanish and French."),
      mc(1, "Who was the first Roman emperor?", ["Augustus", "Julius Caesar", "Nero", "Constantine"], "Augustus became emperor in 27 BC."),
      mc(2, "In the Roman Republic, the Senate was…", ["A group of powerful men who advised and helped govern", "An army unit", "A type of temple", "A law court for slaves"], "The Senate was the most important governing body of the Republic."),
      mc(2, "A Roman legionary was…", ["A professional soldier in the Roman army", "A government official", "A priest", "A slave"], "Legions were the main fighting units of the Roman army."),
      mc(2, "What were Roman aqueducts built to do?", ["Carry water into cities", "Defend city walls", "Move soldiers quickly", "Hold prisoners"], "Aqueducts used gravity to bring fresh water from distant sources."),
      mc(2, "Julius Caesar was assassinated in…", ["44 BC", "509 BC", "27 BC", "476 AD"], "Caesar was killed by a group of senators on 15 March (the Ides of March) in 44 BC."),
      num(3, "What number is the Roman numeral XIV?", 14, "X (10) + IV (4) = 14."),
      mc(3, "The traditional date given for the founding of the Roman Republic is…", ["509 BC", "27 BC", "476 AD", "753 AD"], "The Republic began in 509 BC when the last king was overthrown."),
      mc(3, "The 'Pax Romana' was…", ["A long period of relative peace and stability in the empire", "A famous Roman battle", "A type of Roman law court", "The Roman army's marching song"], "Under Augustus and later emperors, much of the empire enjoyed around 200 years of relative peace."),
      mc(3, "Which two things most helped the Roman Empire to control such a large area?", ["A strong army and a network of roads", "Aeroplanes and trains", "A huge navy and no army", "Radio and newspapers"], "Roads let soldiers, messages and trade move quickly across the empire."),
    ]),

    topic("hist-industrial", "The Industrial Revolution", "🏭", {
      blurb: "How steam power, factories and railways changed Britain from the mid-1700s, and what it meant for workers, cities and the wider world.",
      recap: "From the mid-1700s, Britain changed from a country of farms and workshops to one of factories and cities. Machines powered by steam, plentiful coal and iron, and new transport like canals and railways made goods faster and cheaper. But many workers, including children, faced long hours, danger and crowded, unhealthy housing.",
      example: "Spinning machines let one factory make as much cloth as hundreds of people working by hand.",
      workedExample: {
        1: { question: "In which country did the Industrial Revolution begin?", walkthrough: "Britain, in the mid-1700s." },
        2: { question: "Why did many people move to cities during the Industrial Revolution?", walkthrough: "Factories were built in towns and cities, so people moved there to find work. This is called urbanisation." },
        3: { question: "Put these in order: Watt's improved steam engine, Stephenson's Rocket, the 1833 Factory Act.", walkthrough: "Watt's engine (1769), then Rocket (1829), then the Factory Act (1833)." },
      },
    }, [
      mc(1, "In which country did the Industrial Revolution begin?", ["Britain", "Australia", "Japan", "Brazil"], "It began in Britain in the mid-1700s."),
      mc(1, "Which power source drove many early factories and trains?", ["Steam", "Solar energy", "Nuclear power", "Wind turbines"], "Steam engines burned coal to turn water into steam that moved pistons."),
      mc(1, "Which industry was one of the first to be changed by machines?", ["Textiles (cloth making)", "Space travel", "Computing", "Film making"], "Spinning and weaving machines transformed cloth production."),
      mc(1, "Many people moved from the countryside to towns and cities to…", ["Find work in factories", "Escape factories", "Join the navy only", "Farm bigger fields"], "Factories offered jobs, so cities grew rapidly."),
      mc(2, "What is 'urbanisation'?", ["The growth of towns and cities as people move to them", "Farming on large estates", "Building ships", "The decline of towns"], "Urban means 'to do with cities'."),
      mc(2, "George Stephenson's locomotive 'Rocket' (1829) is famous because it…", ["Showed the success of steam-powered railways", "Was the first aeroplane", "Crossed the English Channel", "Was a coal mine"], "Rocket's success helped start the railway age."),
      mc(2, "Why was Britain well suited to being first?", ["It had plenty of coal and iron ore", "It had no rivers or ports", "It had no trade", "It had little coal"], "Coal fuelled the engines and iron built the machines, and Britain also had ports and trade."),
      mc(2, "Many factory workers in the early Industrial Revolution were…", ["Children as well as adults, working long hours", "Only highly paid engineers", "Only wealthy owners", "Robots"], "Child labour was common until laws, like the Factory Acts, limited it."),
      order(3, "Put these events in order, earliest to most recent.", ["Watt's improved steam engine (1769)", "Stephenson's Rocket (1829)", "The Factory Act limiting children's hours (1833)"], "Earliest", "Most recent", "1769, then 1829, then 1833."),
      mc(3, "How did railways change life and trade?", ["Goods and people could travel faster and more cheaply", "They made trade slower", "They only carried letters", "They stopped factories growing"], "Cheaper, faster transport opened up markets and linked towns."),
      mc(3, "What problem was common in fast-growing industrial cities?", ["Overcrowded housing, poor sanitation and disease", "A shortage of workers", "Too few factories", "No coal"], "Poor drains and clean water supplies led to outbreaks of diseases such as cholera."),
      mc(3, "How was Australia connected to the Industrial Revolution?", ["It exported wool to feed British textile mills", "It built the first steam engine", "It banned all machines", "It had no contact with Britain"], "Wool from Australia became a major export to British mills."),
    ]),
  );

  // ============================================================ GEOGRAPHY
  GEOGRAPHY_TOPICS.push(
    topic("geo-sustain", "Sustainability and Resources", "♻️", {
      blurb: "Renewable and non-renewable resources, the greenhouse effect, ecological footprints, biodiversity and what people can do to protect the environment.",
      recap: "Sustainability means meeting our needs without stopping future generations from meeting theirs. Renewable resources, like sunlight and wind, are replaced naturally, while non-renewable resources, like coal and oil, run out. Burning fossil fuels adds greenhouse gases that trap extra heat in the atmosphere.",
      example: "A solar panel uses sunlight that will never run out, while a coal power station burns a fuel that takes millions of years to form.",
      workedExample: {
        1: { question: "Is wind a renewable or non-renewable resource?", walkthrough: "Renewable. Wind is constantly replaced by natural processes and will not run out." },
        2: { question: "What is the enhanced greenhouse effect?", walkthrough: "Extra greenhouse gases from human activities, like burning fossil fuels, trap more heat than normal and warm the planet." },
        3: { question: "What does 'ecological footprint' measure?", walkthrough: "The amount of land, water and resources a person or community uses, and the waste it produces." },
      },
    }, [
      mc(1, "Which of these is a renewable resource?", ["Wind", "Coal", "Oil", "Natural gas"], "Wind and sunlight are replaced naturally and won't run out."),
      mc(1, "What are the '3 Rs' of waste?", ["Reduce, reuse, recycle", "Read, write, run", "Rain, river, rock", "Remove, replace, repair"], "Reducing and reusing come before recycling."),
      mc(1, "Which gas is the main one released when fossil fuels are burned?", ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"], "Carbon dioxide is the most important greenhouse gas from burning fossil fuels."),
      mc(1, "Deforestation is…", ["The clearing of forests", "The planting of new forests", "A type of weather", "A form of recycling"], "Trees are cut down for farming, timber or building."),
      mc(2, "Sustainability means…", ["Meeting our needs without harming future generations' ability to meet theirs", "Using as many resources as possible now", "Never using any resources", "Only living in cities"], "It is about balancing today's needs with tomorrow's."),
      mc(2, "Which of these is a non-renewable resource?", ["Coal", "Solar energy", "Wind", "Tidal energy"], "Coal formed over millions of years and cannot be replaced quickly."),
      mc(2, "The enhanced greenhouse effect is caused by…", ["Extra greenhouse gases trapping more heat", "The Sun moving closer", "Volcanoes only", "A hole in the ozone layer"], "Human activity adds greenhouse gases that trap more of the Earth's heat."),
      mc(2, "Which action does the most to reduce your carbon footprint?", ["Riding a bike or walking instead of driving short trips", "Leaving lights on", "Buying more new things", "Burning rubbish"], "Less fuel burned means fewer greenhouse gases."),
      mc(3, "An 'ecological footprint' measures…", ["The land and resources needed to support a person or community and absorb its waste", "How big a person's shoes are", "The area of a national park", "The width of a river"], "A bigger footprint means a greater impact on the environment."),
      mc(3, "Biodiversity is…", ["The variety of living things in an area", "The amount of rain in a place", "The number of people in a city", "A type of fuel"], "Healthy ecosystems with high biodiversity are more resilient."),
      mc(3, "Why is plastic in the ocean a problem?", ["Animals can swallow it or get tangled, and it breaks into microplastics", "It makes the water warmer", "It increases the salt", "It helps fish grow"], "Plastic breaks down very slowly and harms marine life and food chains."),
      mc(3, "Desalination is a way of getting fresh water by…", ["Removing salt from seawater", "Collecting rain in tanks", "Digging deeper wells", "Melting glaciers"], "It is used in dry places such as Perth, but it uses a lot of energy."),
    ]),
  );
})();
