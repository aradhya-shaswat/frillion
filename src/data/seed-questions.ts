import type { GeneratedQuestion } from "@/lib/types";

/**
 * Starter pool of 70 open-ended football prompts across all 7 categories.
 * Contains NO hardcoded accepted-answer whitelists — exampleAnswers are strictly
 * illustrative calibration hints for the AI judge, never a closed list.
 */
export const SEED_QUESTIONS: GeneratedQuestion[] = [
  {
    "id": "pl-arsenal-chelsea",
    "category": "premier-league",
    "prompt": "Name a footballer who has played senior competitive football for both Arsenal and Chelsea.",
    "difficulty": "easy",
    "scope": "Senior men's competitive appearances for both clubs.",
    "acceptanceCriteria": [
      "Name a footballer who has played senior competitive football for both Arsenal and Chelsea.",
      "Senior men's competitive appearances for both clubs.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Ashley Cole",
      "William Gallas",
      "Eddie Niedzwiecki"
    ],
    "evidenceSources": [
      "https://www.premierleague.com/news",
      "https://en.wikipedia.org/wiki/Arsenal_F.C.%E2%80%93Chelsea_F.C._rivalry"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "pl-1992-93-clubs",
    "category": "premier-league",
    "prompt": "Name a club that competed in the inaugural 1992–93 Premier League season.",
    "difficulty": "medium",
    "scope": "Any of the 22 founding clubs from 1992–93.",
    "acceptanceCriteria": [
      "Name a club that competed in the inaugural 1992–93 Premier League season.",
      "Any of the 22 founding clubs from 1992–93.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Manchester United",
      "Blackburn Rovers",
      "Wimbledon"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/1992%E2%80%9393_FA_Premier_League",
      "https://www.premierleague.com/tables?co=1&se=1"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "pl-golden-boot",
    "category": "premier-league",
    "prompt": "Name a player who has won (or shared) the Premier League Golden Boot.",
    "difficulty": "easy",
    "scope": "Seasons 1992–93 through 2025–26.",
    "acceptanceCriteria": [
      "Name a player who has won (or shared) the Premier League Golden Boot.",
      "Seasons 1992–93 through 2025–26.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Erling Haaland",
      "Son Heung-min",
      "Chris Sutton"
    ],
    "evidenceSources": [
      "https://www.premierleague.com/stats/top/players/goals",
      "https://en.wikipedia.org/wiki/Premier_League_Golden_Boot"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "pl-title-managers",
    "category": "premier-league",
    "prompt": "Name a manager who has won the Premier League title.",
    "difficulty": "medium",
    "scope": "Seasons 1992–93 through 2025–26 (13 total managers).",
    "acceptanceCriteria": [
      "Name a manager who has won the Premier League title.",
      "Seasons 1992–93 through 2025–26 (13 total managers).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football manager",
      "head coach"
    ],
    "exampleAnswers": [
      "Alex Ferguson",
      "Mikel Arteta",
      "Kenny Dalglish"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_English_football_championship-winning_managers",
      "https://www.premierleague.com/managers"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "pl-100-club",
    "category": "premier-league",
    "prompt": "Name a player in the Premier League 100 Club (100+ Premier League goals).",
    "difficulty": "easy",
    "scope": "Premier League era goals only (from 1992–93).",
    "acceptanceCriteria": [
      "Name a player in the Premier League 100 Club (100+ Premier League goals).",
      "Premier League era goals only (from 1992–93).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Alan Shearer",
      "Michael Owen",
      "Darren Bent"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_footballers_with_100_or_more_Premier_League_goals",
      "https://www.premierleague.com/stats/top/players/goals"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "pl-arsenal-mancity",
    "category": "premier-league",
    "prompt": "Name a footballer who has played senior competitive football for both Arsenal and Manchester City.",
    "difficulty": "medium",
    "scope": "Senior men's competitive appearances for both clubs.",
    "acceptanceCriteria": [
      "Name a footballer who has played senior competitive football for both Arsenal and Manchester City.",
      "Senior men's competitive appearances for both clubs.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "host city"
    ],
    "exampleAnswers": [
      "Gabriel Jesus",
      "Nicolas Anelka",
      "Richard Wright"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/Arsenal_F.C.%E2%80%93Manchester_City_F.C._rivalry"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "pl-leicester-2016",
    "category": "premier-league",
    "prompt": "Name a player who made at least one Premier League appearance for Leicester City in 2015–16.",
    "difficulty": "medium",
    "scope": "Must have played at least 1 PL minute in Leicester's title season.",
    "acceptanceCriteria": [
      "Name a player who made at least one Premier League appearance for Leicester City in 2015–16.",
      "Must have played at least 1 PL minute in Leicester's title season.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "host city"
    ],
    "exampleAnswers": [
      "Jamie Vardy",
      "Danny Simpson",
      "Joe Dodoo"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/2015%E2%80%9316_Leicester_City_F.C._season"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "pl-invincibles-2004",
    "category": "premier-league",
    "prompt": "Name a player who made at least one Premier League appearance for Arsenal's 2003–04 Invincibles.",
    "difficulty": "hard",
    "scope": "League appearances in the 2003–04 season only (Cesc Fàbregas had 0 PL apps).",
    "acceptanceCriteria": [
      "Name a player who made at least one Premier League appearance for Arsenal's 2003–04 Invincibles.",
      "League appearances in the 2003–04 season only (Cesc Fàbregas had 0 PL apps).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Thierry Henry",
      "Gilberto Silva",
      "Justin Hoyte"
    ],
    "evidenceSources": [
      "https://www.arsenal.com/history/the-invincibles",
      "https://en.wikipedia.org/wiki/2003%E2%80%9304_Arsenal_F.C._season"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "pl-two-club-winners",
    "category": "premier-league",
    "prompt": "Name a player who has won the Premier League title with two different clubs.",
    "difficulty": "hard",
    "scope": "Premier League era only (1992–93 onward); pre-1992 First Division titles excluded.",
    "acceptanceCriteria": [
      "Name a player who has won the Premier League title with two different clubs.",
      "Premier League era only (1992–93 onward); pre-1992 First Division titles excluded.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "N'Golo Kanté",
      "Nicolas Anelka",
      "Henning Berg"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_Premier_League_players_with_multiple_titles"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "pl-pfa-poty",
    "category": "premier-league",
    "prompt": "Name a winner of the Men's PFA Players' Player of the Year award in the Premier League era.",
    "difficulty": "hard",
    "scope": "Seasons 1992–93 through 2025–26.",
    "acceptanceCriteria": [
      "Name a winner of the Men's PFA Players' Player of the Year award in the Premier League era.",
      "Seasons 1992–93 through 2025–26.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Mohamed Salah",
      "Riyad Mahrez",
      "Paul McGrath"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/PFA_Players%27_Player_of_the_Year",
      "https://fbref.com/en/awards/PFA-Players-Player-of-the-Year"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "at-ballon-dor-pre1990",
    "category": "all-time",
    "prompt": "Name a Ballon d'Or winner from before 1990 (1956–1989).",
    "difficulty": "medium",
    "scope": "Original France Football Ballon d'Or winners from 1956 through 1989.",
    "acceptanceCriteria": [
      "Name a Ballon d'Or winner from before 1990 (1956–1989).",
      "Original France Football Ballon d'Or winners from 1956 through 1989.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Johan Cruyff",
      "Paolo Rossi",
      "Ihor Belanov"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/Ballon_d%27Or",
      "https://www.uefa.com/news-media/news/0253-0d7b5ef0b965-5f2008b82e5c-1000--ballon-d-or-winners/"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "at-wc-finalists",
    "category": "all-time",
    "prompt": "Name a country that has reached a men's FIFA World Cup final.",
    "difficulty": "easy",
    "scope": "Any finalist from 1930 through 2026 (including predecessor teams).",
    "acceptanceCriteria": [
      "Name a country that has reached a men's FIFA World Cup final.",
      "Any finalist from 1930 through 2026 (including predecessor teams).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "national team",
      "country"
    ],
    "exampleAnswers": [
      "Brazil",
      "Spain",
      "Czechoslovakia"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_finals"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "at-ballon-dor-since1990",
    "category": "all-time",
    "prompt": "Name a Men's Ballon d'Or winner from 1990 through 2026.",
    "difficulty": "easy",
    "scope": "No award was presented in 2020 due to COVID-19.",
    "acceptanceCriteria": [
      "Name a Men's Ballon d'Or winner from 1990 through 2026.",
      "No award was presented in 2020 due to COVID-19.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Lionel Messi",
      "Kaká",
      "Matthias Sammer"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/Ballon_d%27Or",
      "https://www.britannica.com/sports/Ballon-dOr"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "at-euro-winners",
    "category": "all-time",
    "prompt": "Name a country that has won the men's UEFA European Championship (Euros).",
    "difficulty": "easy",
    "scope": "Any champion from 1960 through 2024.",
    "acceptanceCriteria": [
      "Name a country that has won the men's UEFA European Championship (Euros).",
      "Any champion from 1960 through 2024.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "national team",
      "country"
    ],
    "exampleAnswers": [
      "Spain",
      "Portugal",
      "Czechoslovakia"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/UEFA_European_Championship"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "at-wc-final-scorers",
    "category": "all-time",
    "prompt": "Name a player who scored in a men's FIFA World Cup final (1930–2022).",
    "difficulty": "medium",
    "scope": "Regulation and extra-time goals only; shootout penalties excluded. Cutoff: 2022 final.",
    "acceptanceCriteria": [
      "Name a player who scored in a men's FIFA World Cup final (1930–2022).",
      "Regulation and extra-time goals only; shootout penalties excluded. Cutoff: 2022 final.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Lionel Messi",
      "Emmanuel Petit",
      "José Luis Brown"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_final_goalscorers"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "at-afcon-winners",
    "category": "all-time",
    "prompt": "Name a country that has won the Africa Cup of Nations (AFCON) from 1957 through 2023.",
    "difficulty": "medium",
    "scope": "Men's AFCON champions up to Ivory Coast's 2023 edition.",
    "acceptanceCriteria": [
      "Name a country that has won the Africa Cup of Nations (AFCON) from 1957 through 2023.",
      "Men's AFCON champions up to Ivory Coast's 2023 edition.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "national team",
      "country"
    ],
    "exampleAnswers": [
      "Egypt",
      "Algeria",
      "Congo"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "at-wc-golden-boot",
    "category": "all-time",
    "prompt": "Name a men's FIFA World Cup top goalscorer (1930–2022).",
    "difficulty": "medium",
    "scope": "Includes sole and joint tournament top scorers through Qatar 2022.",
    "acceptanceCriteria": [
      "Name a men's FIFA World Cup top goalscorer (1930–2022).",
      "Includes sole and joint tournament top scorers through Qatar 2022.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Kylian Mbappé",
      "Paolo Rossi",
      "Valentin Ivanov"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/FIFA_World_Cup_awards#Golden_Boot"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "at-triple-crown",
    "category": "all-time",
    "prompt": "Name a footballer who has won the FIFA World Cup, European Cup / Champions League, AND Ballon d'Or.",
    "difficulty": "hard",
    "scope": "Must hold all three major trophies (European Cup or UCL counts).",
    "acceptanceCriteria": [
      "Name a footballer who has won the FIFA World Cup, European Cup / Champions League, AND Ballon d'Or.",
      "Must hold all three major trophies (European Cup or UCL counts).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Lionel Messi",
      "Ousmane Dembélé",
      "Paolo Rossi"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/FIFA_World_Cup",
      "https://en.wikipedia.org/wiki/Ballon_d%27Or"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "at-wc-hosts",
    "category": "all-time",
    "prompt": "Name a country that has hosted a men's FIFA World Cup (1930–2022).",
    "difficulty": "easy",
    "scope": "Any sole or co-host nation through Qatar 2022.",
    "acceptanceCriteria": [
      "Name a country that has hosted a men's FIFA World Cup (1930–2022).",
      "Any sole or co-host nation through Qatar 2022.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "national team",
      "country"
    ],
    "exampleAnswers": [
      "Brazil",
      "Italy",
      "Chile"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/FIFA_World_Cup_hosts"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "at-golden-shoe",
    "category": "all-time",
    "prompt": "Name a player who has won (or shared) the European Golden Shoe since 1996–97.",
    "difficulty": "hard",
    "scope": "ESM points-weighted era (1996–97 through 2025–26).",
    "acceptanceCriteria": [
      "Name a player who has won (or shared) the European Golden Shoe since 1996–97.",
      "ESM points-weighted era (1996–97 through 2025–26).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Lionel Messi",
      "Ronaldo Nazário",
      "Nikos Machlas"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/European_Golden_Shoe"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "goat-teammates-two",
    "category": "goat-debate",
    "prompt": "Name a player who has been teammates with at least TWO of Messi, Cristiano Ronaldo and Neymar.",
    "difficulty": "easy",
    "scope": "Senior competitive club or international teammate appearances count.",
    "acceptanceCriteria": [
      "Name a player who has been teammates with at least TWO of Messi, Cristiano Ronaldo and Neymar.",
      "Senior competitive club or international teammate appearances count.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Kylian Mbappé",
      "Marcelo",
      "Francisco Trincão"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/Messi%E2%80%93Ronaldo_rivalry"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "goat-senior-clubs",
    "category": "goat-debate",
    "prompt": "Name a club that Lionel Messi, Cristiano Ronaldo, OR Neymar has played senior competitive football for.",
    "difficulty": "easy",
    "scope": "First-team competitive appearances only (through 2026).",
    "acceptanceCriteria": [
      "Name a club that Lionel Messi, Cristiano Ronaldo, OR Neymar has played senior competitive football for.",
      "First-team competitive appearances only (through 2026).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Barcelona",
      "Juventus",
      "Al-Hilal"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/Lionel_Messi",
      "https://en.wikipedia.org/wiki/Cristiano_Ronaldo",
      "https://en.wikipedia.org/wiki/Neymar"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "goat-barca-1415",
    "category": "goat-debate",
    "prompt": "Name a teammate of Messi and Neymar in Barcelona's 2014–15 treble-winning squad.",
    "difficulty": "medium",
    "scope": "Must have made at least one senior appearance in 2014–15 (excluding Messi and Neymar).",
    "acceptanceCriteria": [
      "Name a teammate of Messi and Neymar in Barcelona's 2014–15 treble-winning squad.",
      "Must have made at least one senior appearance in 2014–15 (excluding Messi and Neymar).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Luis Suárez",
      "Marc-André ter Stegen",
      "Douglas"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/2014%E2%80%9315_FC_Barcelona_season"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "goat-argentina-2022",
    "category": "goat-debate",
    "prompt": "Name a squad teammate of Lionel Messi in Argentina's 2022 FIFA World Cup winning 26-man squad.",
    "difficulty": "medium",
    "scope": "Exclude Lionel Messi himself.",
    "acceptanceCriteria": [
      "Name a squad teammate of Lionel Messi in Argentina's 2022 FIFA World Cup winning 26-man squad.",
      "Exclude Lionel Messi himself.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Emiliano Martínez",
      "Leandro Paredes",
      "Franco Armani"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/2022_FIFA_World_Cup_squads#Argentina"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "goat-portugal-2016",
    "category": "goat-debate",
    "prompt": "Name a squad teammate of Cristiano Ronaldo in Portugal's UEFA Euro 2016 winning 23-man squad.",
    "difficulty": "hard",
    "scope": "Exclude Cristiano Ronaldo himself.",
    "acceptanceCriteria": [
      "Name a squad teammate of Cristiano Ronaldo in Portugal's UEFA Euro 2016 winning 23-man squad.",
      "Exclude Cristiano Ronaldo himself.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Pepe",
      "Ricardo Carvalho",
      "Eduardo"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/UEFA_Euro_2016_squads#Portugal"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "goat-cr7-manutd-0708",
    "category": "goat-debate",
    "prompt": "Name a teammate of Cristiano Ronaldo in Manchester United's 2007–08 Premier League & Champions League winning squad.",
    "difficulty": "medium",
    "scope": "Senior competitive appearances in 2007–08; exclude Cristiano Ronaldo.",
    "acceptanceCriteria": [
      "Name a teammate of Cristiano Ronaldo in Manchester United's 2007–08 Premier League & Champions League winning squad.",
      "Senior competitive appearances in 2007–08; exclude Cristiano Ronaldo.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Wayne Rooney",
      "Gary Neville",
      "Jonny Evans"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/2007%E2%80%9308_Manchester_United_F.C._season"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "goat-cr7-real-1617",
    "category": "goat-debate",
    "prompt": "Name a teammate of Cristiano Ronaldo in Real Madrid's 2016–17 LaLiga & Champions League double-winning squad.",
    "difficulty": "medium",
    "scope": "Senior competitive appearances in 2016–17; exclude Cristiano Ronaldo.",
    "acceptanceCriteria": [
      "Name a teammate of Cristiano Ronaldo in Real Madrid's 2016–17 LaLiga & Champions League double-winning squad.",
      "Senior competitive appearances in 2016–17; exclude Cristiano Ronaldo.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Karim Benzema",
      "Raphaël Varane",
      "Mariano Díaz"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/2016%E2%80%9317_Real_Madrid_CF_season"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "goat-psg-mnm-teammates",
    "category": "goat-debate",
    "prompt": "Name a teammate of BOTH Messi and Neymar at Paris Saint-Germain (2021–2023).",
    "difficulty": "medium",
    "scope": "Senior competitive appearances alongside Messi & Neymar at PSG; exclude both.",
    "acceptanceCriteria": [
      "Name a teammate of BOTH Messi and Neymar at Paris Saint-Germain (2021–2023).",
      "Senior competitive appearances alongside Messi & Neymar at PSG; exclude both.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Kylian Mbappé",
      "Fabián Ruiz",
      "Thilo Kehrer"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/2021%E2%80%9322_Paris_Saint-Germain_F.C._season",
      "https://en.wikipedia.org/wiki/2022%E2%80%9323_Paris_Saint-Germain_F.C._season"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "goat-trio-managers",
    "category": "goat-debate",
    "prompt": "Name a head coach / manager who has coached Messi, Cristiano Ronaldo, OR Neymar in senior club football.",
    "difficulty": "hard",
    "scope": "Must have managed one of the three in competitive senior club matches.",
    "acceptanceCriteria": [
      "Name a head coach / manager who has coached Messi, Cristiano Ronaldo, OR Neymar in senior club football.",
      "Must have managed one of the three in competitive senior club matches.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Pep Guardiola",
      "Ernesto Valverde",
      "László Bölöni"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/Lionel_Messi",
      "https://en.wikipedia.org/wiki/Cristiano_Ronaldo",
      "https://en.wikipedia.org/wiki/Neymar"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "goat-cr7-juve-1819",
    "category": "goat-debate",
    "prompt": "Name a teammate of Cristiano Ronaldo at Juventus during his Serie A spell (2018–2021).",
    "difficulty": "hard",
    "scope": "Senior competitive appearances alongside Ronaldo for Juventus; exclude Ronaldo.",
    "acceptanceCriteria": [
      "Name a teammate of Cristiano Ronaldo at Juventus during his Serie A spell (2018–2021).",
      "Senior competitive appearances alongside Ronaldo for Juventus; exclude Ronaldo.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Paulo Dybala",
      "Blaise Matuidi",
      "Emre Can"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/Cristiano_Ronaldo",
      "https://en.wikipedia.org/wiki/2018%E2%80%9319_Juventus_F.C._season"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ucl-finalists-never-won",
    "category": "champions-league",
    "prompt": "Name a club that has reached a European Cup or UEFA Champions League final (1956–2026) but NEVER won it.",
    "difficulty": "easy",
    "scope": "Both European Cup (1955–1992) and Champions League (1992–2026) eras included.",
    "acceptanceCriteria": [
      "Name a club that has reached a European Cup or UEFA Champions League final (1956–2026) but NEVER won it.",
      "Both European Cup (1955–1992) and Champions League (1992–2026) eras included.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Arsenal",
      "Fiorentina",
      "Partizan"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_European_Cup_and_UEFA_Champions_League_finals"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ucl-winners-all-time",
    "category": "champions-league",
    "prompt": "Name a club that has won the European Cup or UEFA Champions League (1956–2026).",
    "difficulty": "easy",
    "scope": "Both European Cup and modern Champions League winners included (24 clubs).",
    "acceptanceCriteria": [
      "Name a club that has won the European Cup or UEFA Champions League (1956–2026).",
      "Both European Cup and modern Champions League winners included (24 clubs).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Real Madrid",
      "Juventus",
      "Steaua București"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_European_Cup_and_UEFA_Champions_League_finals"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ucl-two-club-players",
    "category": "champions-league",
    "prompt": "Name a player who has won the UEFA Champions League with at least two different clubs (since 1992–93).",
    "difficulty": "medium",
    "scope": "Modern UCL era (1992–93 onward); Clarence Seedorf is the only player with three clubs.",
    "acceptanceCriteria": [
      "Name a player who has won the UEFA Champions League with at least two different clubs (since 1992–93).",
      "Modern UCL era (1992–93 onward); Clarence Seedorf is the only player with three clubs.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Cristiano Ronaldo",
      "Antonio Rüdiger",
      "Christian Panucci"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_UEFA_Champions_League_winners#Players_with_multiple_clubs"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ucl-two-club-managers",
    "category": "champions-league",
    "prompt": "Name a manager who has won the European Cup or UEFA Champions League with two different clubs.",
    "difficulty": "hard",
    "scope": "European Cup and UCL eras combined (only 7 managers total).",
    "acceptanceCriteria": [
      "Name a manager who has won the European Cup or UEFA Champions League with two different clubs.",
      "European Cup and UCL eras combined (only 7 managers total).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Carlo Ancelotti",
      "Luis Enrique",
      "Ernst Happel"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_European_Cup_and_UEFA_Champions_League_winning_managers"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ucl-non-big5-winners",
    "category": "champions-league",
    "prompt": "Name a European Cup / Champions League winning club from outside England, Spain, Germany, Italy or France.",
    "difficulty": "medium",
    "scope": "Both European Cup and UCL eras included (8 clubs total).",
    "acceptanceCriteria": [
      "Name a European Cup / Champions League winning club from outside England, Spain, Germany, Italy or France.",
      "Both European Cup and UCL eras included (8 clubs total).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Ajax",
      "Celtic",
      "Steaua București"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_European_Cup_and_UEFA_Champions_League_finals"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ucl-final-host-cities",
    "category": "champions-league",
    "prompt": "Name a city that has hosted a European Cup or UEFA Champions League final (1956–2026).",
    "difficulty": "medium",
    "scope": "Host city of any final from Paris 1956 through Budapest 2026.",
    "acceptanceCriteria": [
      "Name a city that has hosted a European Cup or UEFA Champions League final (1956–2026).",
      "Host city of any final from Paris 1956 through Budapest 2026.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "host city"
    ],
    "exampleAnswers": [
      "London",
      "Porto",
      "Bern"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_European_Cup_and_UEFA_Champions_League_finals"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ucl-top-scorers-era",
    "category": "champions-league",
    "prompt": "Name a player who finished as sole or joint top scorer in a UEFA Champions League season (1992–93 to 2025–26).",
    "difficulty": "medium",
    "scope": "Champions League proper only (qualifiers excluded).",
    "acceptanceCriteria": [
      "Name a player who finished as sole or joint top scorer in a UEFA Champions League season (1992–93 to 2025–26).",
      "Champions League proper only (qualifiers excluded).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Cristiano Ronaldo",
      "Ruud van Nistelrooy",
      "Milinko Pantić"
    ],
    "evidenceSources": [
      "https://www.uefa.com/uefachampionsleague/history/rankings/players/goals_scored/"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ucl-continental-treble",
    "category": "champions-league",
    "prompt": "Name a men's club that has won the European continental treble (top league, main domestic cup & European Cup/UCL in one season).",
    "difficulty": "medium",
    "scope": "Through 2025–26 (9 clubs including Celtic, PSV, Ajax, Man Utd, Barca, Inter, Bayern, Man City and PSG).",
    "acceptanceCriteria": [
      "Name a men's club that has won the European continental treble (top league, main domestic cup & European Cup/UCL in one season).",
      "Through 2025–26 (9 clubs including Celtic, PSV, Ajax, Man Utd, Barca, Inter, Bayern, Man City and PSG).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Barcelona",
      "Paris Saint-Germain",
      "PSV Eindhoven"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/Treble_(association_football)#Continental_trebles"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ucl-english-clubs-played",
    "category": "champions-league",
    "prompt": "Name an English club that has played in the UEFA Champions League group/league stage (1992–93 to 2025–26).",
    "difficulty": "hard",
    "scope": "Modern UCL proper (1992–93 onward); pre-1992 European Cup appearances excluded.",
    "acceptanceCriteria": [
      "Name an English club that has played in the UEFA Champions League group/league stage (1992–93 to 2025–26).",
      "Modern UCL proper (1992–93 onward); pre-1992 European Cup appearances excluded.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Manchester United",
      "Manchester City",
      "Blackburn Rovers"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/UEFA_Champions_League_records_and_statistics"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ucl-winning-managers-modern",
    "category": "champions-league",
    "prompt": "Name a manager who has won the UEFA Champions League since the 1992–93 rebrand.",
    "difficulty": "hard",
    "scope": "Seasons 1992–93 through 2025–26 (19 unique winning managers).",
    "acceptanceCriteria": [
      "Name a manager who has won the UEFA Champions League since the 1992–93 rebrand.",
      "Seasons 1992–93 through 2025–26 (19 unique winning managers).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football manager",
      "head coach"
    ],
    "exampleAnswers": [
      "Carlo Ancelotti",
      "Hansi Flick",
      "Raymond Goethals"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_European_Cup_and_UEFA_Champions_League_winning_managers"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ll-champions-other",
    "category": "laliga",
    "prompt": "Name a club OTHER than Real Madrid or Barcelona that has won LaLiga.",
    "difficulty": "easy",
    "scope": "Any non-Clásico champion since LaLiga began in 1929 (7 clubs total).",
    "acceptanceCriteria": [
      "Name a club OTHER than Real Madrid or Barcelona that has won LaLiga.",
      "Any non-Clásico champion since LaLiga began in 1929 (7 clubs total).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Atlético Madrid",
      "Sevilla",
      "Real Betis"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_Spanish_football_champions"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ll-real-barca-crossovers",
    "category": "laliga",
    "prompt": "Name a player who has played senior competitive football for BOTH Real Madrid and Barcelona.",
    "difficulty": "easy",
    "scope": "Official senior appearances for both clubs (Alfredo Di Stéfano excluded).",
    "acceptanceCriteria": [
      "Name a player who has played senior competitive football for BOTH Real Madrid and Barcelona.",
      "Official senior appearances for both clubs (Alfredo Di Stéfano excluded).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Luís Figo",
      "Gheorghe Hagi",
      "Justo Tejada"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/El_Cl%C3%A1sico#Players_who_played_for_both_clubs"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ll-pichichi-since-1990",
    "category": "laliga",
    "prompt": "Name a winner of the LaLiga Pichichi Trophy (top scorer) from 1989–90 through 2025–26.",
    "difficulty": "medium",
    "scope": "Seasons 1989–90 to 2025–26 inclusive.",
    "acceptanceCriteria": [
      "Name a winner of the LaLiga Pichichi Trophy (top scorer) from 1989–90 through 2025–26.",
      "Seasons 1989–90 to 2025–26 inclusive.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Lionel Messi",
      "Ruud van Nistelrooy",
      "Manolo"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/Pichichi_Trophy",
      "https://www.rsssf.org/tablesp/spantops.html"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ll-zamora-since-1990",
    "category": "laliga",
    "prompt": "Name a goalkeeper who won the LaLiga Ricardo Zamora Trophy from 1989–90 through 2025–26.",
    "difficulty": "hard",
    "scope": "Awarded to the qualifying keeper with the lowest goals-to-games ratio.",
    "acceptanceCriteria": [
      "Name a goalkeeper who won the LaLiga Ricardo Zamora Trophy from 1989–90 through 2025–26.",
      "Awarded to the qualifying keeper with the lowest goals-to-games ratio.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "goalkeeper",
      "footballer"
    ],
    "exampleAnswers": [
      "Jan Oblak",
      "José Manuel Pinto",
      "Juan Carlos Ablanedo"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/Ricardo_Zamora_Trophy"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ll-copa-del-rey-winners",
    "category": "laliga",
    "prompt": "Name a club that has won the Copa del Rey.",
    "difficulty": "medium",
    "scope": "Any official Copa del Rey champion since 1903.",
    "acceptanceCriteria": [
      "Name a club that has won the Copa del Rey.",
      "Any official Copa del Rey champion since 1903.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Barcelona",
      "Real Betis",
      "Arenas Club de Getxo"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/Copa_del_Rey"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ll-title-managers-modern",
    "category": "laliga",
    "prompt": "Name a manager who has won the LaLiga title since 1990–91.",
    "difficulty": "medium",
    "scope": "Seasons 1990–91 through 2025–26.",
    "acceptanceCriteria": [
      "Name a manager who has won the LaLiga title since 1990–91.",
      "Seasons 1990–91 through 2025–26.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football manager",
      "head coach"
    ],
    "exampleAnswers": [
      "Pep Guardiola",
      "Ernesto Valverde",
      "Jorge Valdano"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_Spanish_football_champions"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ll-atletico-2014",
    "category": "laliga",
    "prompt": "Name a player who appeared in LaLiga for Atlético Madrid's 2013–14 title-winning team.",
    "difficulty": "medium",
    "scope": "Must have made at least one LaLiga appearance for Atlético in 2013–14.",
    "acceptanceCriteria": [
      "Name a player who appeared in LaLiga for Atlético Madrid's 2013–14 title-winning team.",
      "Must have made at least one LaLiga appearance for Atlético in 2013–14.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Diego Costa",
      "Miranda",
      "Cristian Rodríguez"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/2013%E2%80%9314_Atl%C3%A9tico_Madrid_season"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ll-barca-0809",
    "category": "laliga",
    "prompt": "Name a player who appeared in LaLiga for Barcelona's 2008–09 treble-winning squad.",
    "difficulty": "medium",
    "scope": "Must have played at least one LaLiga match in 2008–09.",
    "acceptanceCriteria": [
      "Name a player who appeared in LaLiga for Barcelona's 2008–09 treble-winning squad.",
      "Must have played at least one LaLiga match in 2008–09.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Lionel Messi",
      "Víctor Valdés",
      "Martín Cáceres"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/2008%E2%80%9309_FC_Barcelona_season"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ll-real-madrid-1112",
    "category": "laliga",
    "prompt": "Name a player who appeared in LaLiga for Real Madrid's 100-point 2011–12 title-winning team.",
    "difficulty": "hard",
    "scope": "Must have played at least one LaLiga match in 2011–12.",
    "acceptanceCriteria": [
      "Name a player who appeared in LaLiga for Real Madrid's 100-point 2011–12 title-winning team.",
      "Must have played at least one LaLiga match in 2011–12.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Cristiano Ronaldo",
      "Pepe",
      "Lassana Diarra"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/2011%E2%80%9312_Real_Madrid_CF_season"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "ll-top4-since-2000",
    "category": "laliga",
    "prompt": "Name a club that has finished inside LaLiga's top 4 in any season from 1999–2000 through 2025–26.",
    "difficulty": "hard",
    "scope": "Final league table position of 1st–4th since 1999–2000.",
    "acceptanceCriteria": [
      "Name a club that has finished inside LaLiga's top 4 in any season from 1999–2000 through 2025–26.",
      "Final league table position of 1st–4th since 1999–2000.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Real Madrid",
      "Real Sociedad",
      "Real Zaragoza"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/La_Liga"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "l1-pre-qsi-champions",
    "category": "ligue-1",
    "prompt": "Name a club that won the French top-flight title (Division 1 / Ligue 1) before the modern PSG QSI era (before 2012–13).",
    "difficulty": "easy",
    "scope": "Seasons 1932–33 through 2011–12. Note: 1992–93 title was revoked.",
    "acceptanceCriteria": [
      "Name a club that won the French top-flight title (Division 1 / Ligue 1) before the modern PSG QSI era (before 2012–13).",
      "Seasons 1932–33 through 2011–12. Note: 1992–93 title was revoked.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Lyon",
      "Nantes",
      "Olympique Lillois"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_French_football_champions"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "l1-psg-marseille",
    "category": "ligue-1",
    "prompt": "Name a player who has played senior competitive football for BOTH Paris Saint-Germain and Olympique de Marseille.",
    "difficulty": "medium",
    "scope": "Senior competitive appearances for both Le Classique rivals.",
    "acceptanceCriteria": [
      "Name a player who has played senior competitive football for BOTH Paris Saint-Germain and Olympique de Marseille.",
      "Senior competitive appearances for both Le Classique rivals.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Adrien Rabiot",
      "Modeste M'Bami",
      "Fabrice Abriel"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/Le_Classique"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "l1-top-scorers-since-1990",
    "category": "ligue-1",
    "prompt": "Name a player who finished as Ligue 1 / Division 1 top goalscorer from 1989–90 through 2025–26.",
    "difficulty": "medium",
    "scope": "Sole or joint top scorers in France's top flight.",
    "acceptanceCriteria": [
      "Name a player who finished as Ligue 1 / Division 1 top goalscorer from 1989–90 through 2025–26.",
      "Sole or joint top scorers in France's top flight.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Kylian Mbappé",
      "Djibril Cissé",
      "Roger Boli"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_Ligue_1_top_scorers"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "l1-unfp-poty",
    "category": "ligue-1",
    "prompt": "Name a winner of the UNFP Ligue 1 Player of the Year award (1993–94 through 2025–26).",
    "difficulty": "medium",
    "scope": "No award was presented for 2019–20.",
    "acceptanceCriteria": [
      "Name a winner of the UNFP Ligue 1 Player of the Year award (1993–94 through 2025–26).",
      "No award was presented for 2019–20.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Kylian Mbappé",
      "Michael Essien",
      "Vincent Guérin"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/UNFP_Ligue_1_Player_of_the_Year"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "l1-monaco-1617",
    "category": "ligue-1",
    "prompt": "Name a player who appeared in Ligue 1 for AS Monaco's 2016–17 title-winning squad.",
    "difficulty": "easy",
    "scope": "Must have made at least one Ligue 1 appearance for Monaco in 2016–17.",
    "acceptanceCriteria": [
      "Name a player who appeared in Ligue 1 for AS Monaco's 2016–17 title-winning squad.",
      "Must have made at least one Ligue 1 appearance for Monaco in 2016–17.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Kylian Mbappé",
      "Danijel Subašić",
      "Almamy Touré"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/2016%E2%80%9317_AS_Monaco_FC_season"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "l1-lille-2021",
    "category": "ligue-1",
    "prompt": "Name a player who appeared in Ligue 1 for Lille OSC's 2020–21 title-winning squad.",
    "difficulty": "medium",
    "scope": "Must have made at least one Ligue 1 appearance for Lille in 2020–21.",
    "acceptanceCriteria": [
      "Name a player who appeared in Ligue 1 for Lille OSC's 2020–21 title-winning squad.",
      "Must have made at least one Ligue 1 appearance for Lille in 2020–21.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Mike Maignan",
      "Boubakary Soumaré",
      "Tiago Djaló"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/2020%E2%80%9321_Lille_OSC_season"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "l1-coupe-de-france-since-1990",
    "category": "ligue-1",
    "prompt": "Name a club that has won the Coupe de France since 1989–90 through 2025–26.",
    "difficulty": "easy",
    "scope": "1991–92 was cancelled after the Furiani stadium disaster.",
    "acceptanceCriteria": [
      "Name a club that has won the Coupe de France since 1989–90 through 2025–26.",
      "1991–92 was cancelled after the Furiani stadium disaster.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Paris Saint-Germain",
      "Toulouse",
      "Sochaux"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_Coupe_de_France_finals"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "l1-lyon-7-streak",
    "category": "ligue-1",
    "prompt": "Name a player who won a Ligue 1 title with Lyon during their seven-in-a-row streak (2001–02 to 2007–08).",
    "difficulty": "hard",
    "scope": "Must have won at least one league title with Olympique Lyonnais in that era.",
    "acceptanceCriteria": [
      "Name a player who won a Ligue 1 title with Lyon during their seven-in-a-row streak (2001–02 to 2007–08).",
      "Must have won at least one league title with Olympique Lyonnais in that era.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Karim Benzema",
      "Sylvain Wiltord",
      "Anthony Réveillère"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/Olympique_Lyonnais"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "l1-european-finalists",
    "category": "ligue-1",
    "prompt": "Name a French club (or AS Monaco) that has reached a major UEFA final (European Cup/UCL, UEFA Cup/UEL, or Cup Winners' Cup).",
    "difficulty": "hard",
    "scope": "Major UEFA club finals only (Intertoto Cup excluded).",
    "acceptanceCriteria": [
      "Name a French club (or AS Monaco) that has reached a major UEFA final (European Cup/UCL, UEFA Cup/UEL, or Cup Winners' Cup).",
      "Major UEFA club finals only (Intertoto Cup excluded).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Paris Saint-Germain",
      "Saint-Étienne",
      "SC Bastia"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/French_football_clubs_in_European_competitions"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "l1-title-managers-modern",
    "category": "ligue-1",
    "prompt": "Name a manager who has won the French Division 1 / Ligue 1 title from 1993–94 through 2025–26.",
    "difficulty": "hard",
    "scope": "Managers who lifted the Ligue 1 trophy over that span.",
    "acceptanceCriteria": [
      "Name a manager who has won the French Division 1 / Ligue 1 title from 1993–94 through 2025–26.",
      "Managers who lifted the Ligue 1 trophy over that span.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football manager",
      "head coach"
    ],
    "exampleAnswers": [
      "Luis Enrique",
      "Rudi Garcia",
      "Daniel Leclercq"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_French_football_champions"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "obs-euro-trophy-no-league",
    "category": "obscure",
    "prompt": "Name a club that has won a major UEFA European trophy but NEVER won its domestic top-flight league.",
    "difficulty": "medium",
    "scope": "Major trophies: European Cup/UCL, UEFA Cup/UEL, Cup Winners' Cup, or Conference League.",
    "acceptanceCriteria": [
      "Name a club that has won a major UEFA European trophy but NEVER won its domestic top-flight league.",
      "Major trophies: European Cup/UCL, UEFA Cup/UEL, Cup Winners' Cup, or Conference League.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "West Ham United",
      "Atalanta",
      "Real Zaragoza"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_UEFA_club_competition_winners"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "obs-wc-one-appearance",
    "category": "obscure",
    "prompt": "Name a team that made strictly ONE men's FIFA World Cup appearance between 1930 and 2022.",
    "difficulty": "medium",
    "scope": "Cutoff: Qatar 2022. Predecessor teams like East Germany & Dutch East Indies count.",
    "acceptanceCriteria": [
      "Name a team that made strictly ONE men's FIFA World Cup appearance between 1930 and 2022.",
      "Cutoff: Qatar 2022. Predecessor teams like East Germany & Dutch East Indies count.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "national team",
      "country"
    ],
    "exampleAnswers": [
      "Iceland",
      "Angola",
      "Indonesia"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/FIFA_World_Cup_all-time_table"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "obs-cup-winners-cup",
    "category": "obscure",
    "prompt": "Name a club that won the UEFA Cup Winners' Cup (1961–1999).",
    "difficulty": "medium",
    "scope": "Discontinued after Lazio won the final edition in 1999.",
    "acceptanceCriteria": [
      "Name a club that won the UEFA Cup Winners' Cup (1961–1999).",
      "Discontinued after Lazio won the final edition in 1999.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Barcelona",
      "Valencia",
      "Slovan Bratislava"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/UEFA_Cup_Winners%27_Cup"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "obs-fa-cup-no-pl",
    "category": "obscure",
    "prompt": "Name a club that has won the English FA Cup but has NEVER played in the Premier League (since 1992–93).",
    "difficulty": "hard",
    "scope": "Through 2025–26. Historic amateur and EFL winners included.",
    "acceptanceCriteria": [
      "Name a club that has won the English FA Cup but has NEVER played in the Premier League (since 1992–93).",
      "Through 2025–26. Historic amateur and EFL winners included.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Preston North End",
      "Old Etonians",
      "Blackburn Olympic"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_FA_Cup_finals"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "obs-bundesliga-non-bayern-bvb",
    "category": "obscure",
    "prompt": "Name a club OTHER than Bayern Munich or Borussia Dortmund that has won the German Bundesliga (since 1963–64).",
    "difficulty": "easy",
    "scope": "Modern Bundesliga era only (1963–64 through 2025–26).",
    "acceptanceCriteria": [
      "Name a club OTHER than Bayern Munich or Borussia Dortmund that has won the German Bundesliga (since 1963–64).",
      "Modern Bundesliga era only (1963–64 through 2025–26).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Bayer Leverkusen",
      "Hamburger SV",
      "Eintracht Braunschweig"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_German_football_champions#Bundesliga_(1963%E2%80%93present)"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "obs-serie-a-non-big3",
    "category": "obscure",
    "prompt": "Name a club OTHER than Juventus, AC Milan or Inter Milan that has won the Italian top-flight title (Scudetto).",
    "difficulty": "easy",
    "scope": "All-time Italian Football Championship & Serie A champions.",
    "acceptanceCriteria": [
      "Name a club OTHER than Juventus, AC Milan or Inter Milan that has won the Italian top-flight title (Scudetto).",
      "All-time Italian Football Championship & Serie A champions.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Napoli",
      "Bologna",
      "Novese"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_Italian_football_champions"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "obs-copa-libertadores-winners",
    "category": "obscure",
    "prompt": "Name a club that has won South America's Copa Libertadores (1960–2026).",
    "difficulty": "medium",
    "scope": "Any official CONMEBOL Copa Libertadores champion.",
    "acceptanceCriteria": [
      "Name a club that has won South America's Copa Libertadores (1960–2026).",
      "Any official CONMEBOL Copa Libertadores champion.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Boca Juniors",
      "Estudiantes",
      "Argentinos Juniors"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_Copa_Libertadores_finals"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "obs-english-champions-no-pl",
    "category": "obscure",
    "prompt": "Name a club that has won the English top-flight league title (First Division) but NEVER won the Premier League.",
    "difficulty": "medium",
    "scope": "Must have won pre-1992 First Division, zero Premier League crowns (1992–93 to 2025–26).",
    "acceptanceCriteria": [
      "Name a club that has won the English top-flight league title (First Division) but NEVER won the Premier League.",
      "Must have won pre-1992 First Division, zero Premier League crowns (1992–93 to 2025–26).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Tottenham Hotspur",
      "Wolverhampton Wanderers",
      "Preston North End"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_English_football_champions"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "obs-uefa-cup-uel-non-big5",
    "category": "obscure",
    "prompt": "Name a club from outside Europe's Big 5 leagues that won the UEFA Cup or UEFA Europa League.",
    "difficulty": "hard",
    "scope": "Outside England, Spain, Germany, Italy & France (1971–72 onward).",
    "acceptanceCriteria": [
      "Name a club from outside Europe's Big 5 leagues that won the UEFA Cup or UEFA Europa League.",
      "Outside England, Spain, Germany, Italy & France (1971–72 onward).",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "football club"
    ],
    "exampleAnswers": [
      "Porto",
      "Galatasaray",
      "IFK Göteborg"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/List_of_UEFA_Cup_and_Europa_League_finals"
    ],
    "generatedBy": "seed"
  },
  {
    "id": "obs-3-big5-leagues-winners",
    "category": "obscure",
    "prompt": "Name a footballer who has won top-flight league titles in at least THREE of Europe's Big 5 leagues.",
    "difficulty": "hard",
    "scope": "England, Spain, Italy, Germany and France top divisions.",
    "acceptanceCriteria": [
      "Name a footballer who has won top-flight league titles in at least THREE of Europe's Big 5 leagues.",
      "England, Spain, Italy, Germany and France top divisions.",
      "Any factually verified real-world entity satisfying every stated condition counts, even if not listed in exampleAnswers."
    ],
    "rejectionCriteria": [
      "Reject entities outside the stated competition, era, or club boundary.",
      "Reject subjective answers, youth-only appearances where senior appearances are required, or ambiguous partial names (e.g. just 'Manchester')."
    ],
    "answerEntityTypes": [
      "footballer"
    ],
    "exampleAnswers": [
      "Cristiano Ronaldo",
      "Arjen Robben",
      "Mark van Bommel"
    ],
    "evidenceSources": [
      "https://en.wikipedia.org/wiki/Big_Five_(football)"
    ],
    "generatedBy": "seed"
  }
];
