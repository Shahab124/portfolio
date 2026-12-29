// Long-form copy for /work/[slug]. Every claim traces to the sources listed on the project in profile.json.
export type CaseStudy = {
  slug: string;
  kicker: string;
  image: 'rag' | 'qarzwatch' | 'truckmatch' | 'odi' | 'chicken';
  imageAlt: string;
  problem: string;
  data: string;
  approach: string[];
  result: string;
  limitations: string[];
  learned: string;
};

export const caseStudyCopy: Record<string, CaseStudy> = {

  'chicken-market': {
    slug: 'chicken-market',
    kicker: 'When should a farmer buy chicks? A five-week price warning',
    image: 'chicken',
    imageAlt: 'The Chicken Market Warning app on Hugging Face Spaces: a purchase-date planner saying 5 January 2027 is a good time to buy chicks.',
    problem:
      'A Pakistani broiler farmer buys day-old chicks today and sells the grown birds about five weeks later. If the farm-gate price is in a low phase by then, the batch can lose money. The question for this group ML project: can public data warn a farmer, five weeks ahead, that the sale week is likely to be a low-price week?',
    data:
      'A weekly dataset built from public sources only: PBS price reports, AGBRO farm-gate and day-old-chick rates, AMIS feed prices, World Bank, SBP and PSO figures, Open-Meteo weather, Google Trends, Eid and Ramzan calendars and price-related news. 357 weeks by 76 series (January 2020 to November 2026), every row with its source, and only 0.42% of cells gap-filled.',
    approach: [
      'Two honest baselines first: "no change" (the price in five weeks equals today’s) and "same week last year".',
      'A three-regime Hidden Markov Model to find hidden low, normal and high market phases, with regime probabilities pushed five weeks ahead.',
      'Gradient boosting on 92 features (feed, chick prices, exchange rate, weather, calendar, events) predicting the price five weeks ahead, turned into a low-phase warning.',
      'An ensemble of HMM, gradient boosting and a seasonal profile, and a walk-forward test on the last two years: at every week the models only see the past.',
      'A Gradio app on Hugging Face with a purchase planner for any date, accuracy by forecast distance, a past-week checker and the full results.',
    ],
    result:
      'Over 104 test weeks, gradient boosting cut the five-week-ahead error from 55.8 to 40.0 Rs/kg (MAPE 16.5% to 11.9%) compared with "no change", with a low-phase ROC-AUC of 0.64. When its advice was BUY, the price five weeks later averaged Rs 362/kg; when it was WAIT, Rs 318/kg. The ensemble had the best low-phase F1 (0.58). The deployed planner works for any date.',
    limitations: [
      'The warning is a modest signal (ROC-AUC 0.64), not a guarantee; the app says it is not financial advice.',
      'Accuracy falls with distance: past about three months the answer rests on season, Eid timing and the price level.',
      'AGBRO farm-gate rates can no longer be collected (the site blocked crawlers in November 2026), so the planner uses PBS live-chicken prices.',
      'The "classifier" version of gradient boosting was weak (F1 0.26), so the final advice uses the price-based warning instead.',
    ],
    learned:
      'Most of the value came from the data work: collecting, aligning and documenting dozens of messy public sources so that every number can be traced. And beating a "no change" baseline on real prices is harder, and more honest, than reporting an accuracy score on a random split.',
  },
  'rag-pdf-chatbot': {
    slug: 'rag-pdf-chatbot',
    kicker: 'Answers only from your PDFs, with page citations',
    image: 'rag',
    imageAlt: 'The live RAG chatbot on Hugging Face Spaces: PDF upload, Build Index button, top-k and temperature sliders, and a chat panel.',
    problem:
      'A language model will happily answer questions about a document it has never seen. I wanted a chatbot that answers only from the PDFs you upload, says so when the answer is not there, and shows where each answer came from.',
    data:
      'Whatever the user uploads. Text is extracted page by page with pypdf, and every chunk keeps its file name and page number so answers can cite them.',
    approach: [
      'Split each page into sentences and pack them into chunks of up to 1,200 characters, carrying the last 200 characters of the previous chunk forward so ideas that cross a boundary are not lost.',
      'Index the chunks. The repository version embeds them with sentence-transformers all-MiniLM-L6-v2 (normalised, so cosine similarity is a dot product); the live Space uses a TF-IDF index, which is lighter on a free CPU.',
      'For each question, take the top-k most similar chunks (adjustable from 1 to 8 in the live app) and send only those to Llama 3.3 70B through the Groq API.',
      'The system prompt forbids answering beyond the context, gives a fixed reply when the PDFs do not contain the answer, and asks for file and page references.',
      'The repository version adds conversation memory and a spoken answer through gTTS.',
    ],
    result:
      'A deployed Gradio app on Hugging Face Spaces with PDF preview, top-k and temperature controls, and answers that cite their source pages. In a test on 29 Dec 2026, upload, indexing and retrieval worked and returned the correct page; the generation step currently returns a Groq model-access error that needs a key or model update in the Space settings.',
    limitations: [
      'Retrieval quality depends on clean text extraction; scanned PDFs without a text layer return nothing.',
      'The index lives in server memory, so it resets when the Space restarts and is shared by whoever is using it.',
      'There is no evaluation set yet, so answer quality is judged by hand, not measured.',
    ],
    learned:
      'Most of the work in RAG happens before the model is called: chunk size, overlap and what metadata survives decide whether the right paragraph ever reaches the prompt. Deploying it also taught me to read provider errors carefully — models get retired, and an app that hard-codes one breaks without any change to its own code.',
  },

  qarzwatch: {
    slug: 'qarzwatch',
    kicker: 'Measuring loan-app harassment without accusing anyone',
    image: 'qarzwatch',
    imageAlt: 'The QarzWatch demo: a review pasted into the Try it tab is classified as Harassment / threats with 99% confidence.',
    problem:
      'Borrowers in Pakistan leave thousands of reviews about digital-lending apps, in English, Roman Urdu and Urdu. Buried in them are reports of harassment, misuse of contact lists and hidden charges. The team’s question: can those complaints be measured per app and per month, carefully enough that the numbers are useful but never mistaken for proof?',
    data:
      '2,500 public reviews from Google Play, the App Store, YouTube and forums about 22 apps. Personal details were scrubbed before anything touched disk, review IDs are salted hashes, and every row keeps its provenance. Social platforms were dropped by the team and documented as a limitation.',
    approach: [
      'Six labels written into a labelling guide: harassment or threats, data misuse, hidden charges or excess interest, fraud or scam, other complaint, no complaint.',
      'Two independent AI annotation passes (Cohen’s κ = 0.91) plus a third pass to resolve disagreements. A 420-item test set is set aside for human verification.',
      'Baselines first: majority class, keyword rules, TF-IDF with a linear SVM and logistic regression. Then XLM-RoBERTa and MuRIL fine-tuned on Colab, three seeds each.',
      'Four splits that ask different questions: a random split, unseen apps, the latest six months, and training on Play Store only to test other platforms.',
      'App-by-month severity scores with bootstrap confidence intervals, and a rule-based check of each licensed lender’s disclosed maximum APR against the regulator’s cap.',
    ],
    result:
      'The fine-tuned XLM-RoBERTa reaches a macro-F1 of 0.794 ± 0.009 on the random split and 0.807 ± 0.010 on apps it never saw, against 0.761 and 0.737 for the TF-IDF + SVM baseline. The model and a Gradio demo are public on Hugging Face; the demo explains, ranks apps, shows trends and classifies any review you paste.',
    limitations: [
      'Every score is on AI-labelled test sets; human verification is still pending.',
      'Performance drops to 0.516 macro-F1 when trained on Play reviews and tested on other platforms.',
      'Fraud is the weakest class: the SVM baseline recalls only about half of fraud reviews.',
      'App-store reviews are not a random sample of borrowers, and the outputs are complaint signals, not evidence against any company.',
    ],
    learned:
      'The splits mattered more than the model. A random split flatters everything; the unseen-app and other-platform splits told us where the model would actually fail. Writing the disclaimer early also shaped every design decision after it.',
  },

  truckmatch: {
    slug: 'truckmatch',
    kicker: 'Filling the trucks that drive home empty',
    image: 'truckmatch',
    imageAlt: 'The TruckMatch landing page: "Freight that finds its truck" over a map of Pakistan with simulated truck positions.',
    problem:
      'Many trucks in Pakistan drive their return leg empty. The fuel is burned either way, so a load that fits a trip a driver is already making costs almost nothing to carry — if the shipper and the driver can find each other.',
    data:
      'No dataset: this is a product. The domain model is the hard part — a load (what a shipper needs moved), a truck (registration, type, capacity), a trip (a route a driver is taking, with spare capacity), and a booking that connects a load to a trip.',
    approach: [
      'Vibe-coded: built mainly through AI-assisted coding.',
      'FastAPI with async MongoDB (Motor) and Pydantic models for users, trucks, trips, loads and bookings.',
      'OAuth2 password flow issuing JWTs; two roles, shipper and driver, and every resource scoped to its owner.',
      'Trip search by route and minimum capacity; a booking lifecycle of request, accept or reject, complete and rate; live trip locations and a role-aware dashboard summary.',
      '11 automated tests with pytest and mongomock; Docker image and a Render blueprint that keeps secrets out of the repo.',
      'React 19 + Vite frontend with React Router 7, an Axios interceptor that handles tokens and expired sessions in one place, Tailwind CSS v4, Framer Motion and a Leaflet map. Deployed on Vercel.',
    ],
    result:
      'A working full-stack app: the frontend is live on Vercel and the API is containerised with a deploy blueprint. The live-tracking map uses simulated positions and says so on the page.',
    limitations: [
      'No AI and no automatic matching: people search and request; the system enforces the rules.',
      'City coordinates come from a fixed list of 20 cities, so arbitrary addresses are not supported.',
      'Tests cover authentication and trucks; bookings and trips need more.',
    ],
    learned:
      'The API was the easy part. Deciding what a trip is versus a load, keeping auth state coherent across route changes, handling a token that expires mid-session and making empty states look intentional took longer. Building both sides showed me every shortcut I took in the API from the UI side.',
  },

  'odi-cricket': {
    slug: 'odi-cricket',
    kicker: 'A wicket predictor, and the leakage I found later',
    image: 'odi',
    imageAlt: 'The ODI cricket Streamlit app on Hugging Face Spaces, predicting 262.1 wickets from default inputs.',
    problem:
      'Explore what separates the most successful ODI bowlers, and let anyone enter a bowler’s career numbers to estimate their total wickets.',
    data:
      'The Kaggle “Most Wickets in ODI History” table: 79 bowlers, 15 columns including matches, innings, balls, runs conceded, average, economy, strike rate and 4- and 5-wicket hauls.',
    approach: [
      'EDA in a notebook: distributions, bowlers per country, wickets per country, top ten bowlers, scatter plots and a correlation heatmap.',
      'A linear regression on matches, innings, balls, runs, average, economy and 4- and 5-wicket hauls, with an 80/20 split.',
      'A Streamlit app with Introduction, EDA and Predict pages, deployed on Hugging Face Spaces.',
    ],
    result:
      'The notebook reports R² = 0.944 and MAE = 15.3 wickets on the test set, and the deployed app predicts in real time. But the score is not the achievement it looks like: bowling average is defined as runs conceded divided by wickets, so runs ÷ average gives back the wickets themselves. In this dataset that identity holds to within 0.21 wickets for every one of the 79 bowlers. With both columns as features, the model is mostly learning arithmetic.',
    limitations: [
      'Target leakage through Runs and Average, as above. An honest version would drop them or predict something not defined by them.',
      '79 rows is too few for a reliable test score; a 16-row test set moves a lot with one bowler.',
      'The model cannot extrapolate to bowlers outside this all-time top list.',
    ],
    learned:
      'Turning a dataset into a deployed app taught me the pipeline end to end, including debugging deployment. Looking back at it taught me something more useful: when a simple model scores suspiciously well, check how the features are defined before celebrating.',
  },
};
