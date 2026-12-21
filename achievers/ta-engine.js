/* Teen Achievers (NEP-D, ages 14–18) · Bhagavad-gītā lessons · C-A-P engine
   Challenge (The Big Question, Concept Lock, Primary Source, Cross-examination)
   Autonomy (Life Audit Stress Test, Decision Matrix)
   Pragmatic proof (Deadline Sprint, Reset Anchor, Proof Protocol, Mastery Board).
   Lessons live in achievers/bg/CC/V.js and call PIE_ACHIEVERS.define(key, spec).
   Everything is saved only in this browser. No accounts, no leaderboards, no scores against others. */
window.PIE_ACHIEVERS=(function(){
  "use strict";
  const PERSONA="nep-d",VER="60",BASE=(document.currentScript&&document.currentScript.src)?document.currentScript.src.replace(/ta-engine\.js.*$/,""):"achievers/";
  const DONE={
    "bg/1/1":"The Question Behind the Question",
    "bg/1/2":"Polite on the Outside",
    "bg/1/3":"The Student Across the Field",
    "bg/1/4":"Measuring Everyone Against Two",
    "bg/1/5":"A List That Keeps Growing",
    "bg/1/6":"Young, and Already Great",
    "bg/1/7":"Now Look at Our Side",
    "bg/1/8":"Family Names on the List",
    "bg/1/9":"Ready to Give Everything for the Wrong Cause",
    "bg/1/10":"Strength on Paper",
    "bg/1/11":"Keeping Everyone on Side",
    "bg/1/12":"The Grandfather Who Knew",
    "bg/1/13":"When Everyone Gets Loud",
    "bg/1/14":"White Horses, Different Sound",
    "bg/1/15":"Names You Earn",
    "bg/1/16-18":"The Tactful Messenger",
    "bg/1/19":"Same Sound, Two Reactions",
    "bg/1/20":"The Flag Says Who You Serve",
    "bg/1/21-22":"Kṛṣṇa Takes the Reins",
    "bg/1/23":"Know Who You’re Facing",
    "bg/1/24":"The One Who Conquered Sleep",
    "bg/1/25":"A Friend Who Reads Your Mind",
    "bg/1/26":"Familiar Faces Everywhere",
    "bg/1/27":"Compassion That Overwhelms",
    "bg/1/28":"Soft-Hearted, Not Weak",
    "bg/1/29":"Which Kind of Trembling?",
    "bg/1/30":"Spinning Mind, Real Self-Interest",
    "bg/1/31":"Winning Without Wanting It",
    "bg/1/32-35":"Who Is It All For?",
    "bg/1/36":"Forgiveness Is Not Fear",
    "bg/1/37-38":"Seeing What Others Can’t",
    "bg/1/39":"Who Keeps the Traditions Going?",
    "bg/1/40":"Protection Is a Duty",
    "bg/1/41":"The Offering That Covers Generations",
    "bg/1/42":"Blind Leaders, Lost Followers",
    "bg/1/43":"How Do You Actually Know?",
    "bg/1/44":"Stop Before You Start",
    "bg/1/45":"Soft Heart, Unfinished Thinking",
    "bg/1/46":"Chapter 1 Debrief: Sitting Down to Listen",
    "bg/2/1":"Rescue the Swimmer, Not the Shirt",
    "bg/2/2":"Who Is Actually Speaking?",
    "bg/2/3":"Uttiṣṭha: Stand Up",
    "bg/2/4":"Respect Under Pressure",
    "bg/2/5":"Teachers Who Lost Their Way",
    "bg/2/6":"When Both Options Look Bad",
    "bg/2/7":"The Moment You Ask for Help",
    "bg/2/8":"What Success Can’t Solve",
    "bg/2/9":"Silence Before the Turn",
    "bg/2/10":"The Smile of a Friend Turned Teacher",
    "bg/2/11":"Learned Words, Missing Knowledge",
    "bg/2/12":"Never Not Existing",
    "bg/2/13":"Same Self, Changing Body",
    "bg/2/14":"Weather Doesn’t Cancel Duty",
    "bg/2/15":"Equal in Wins and Losses",
    "bg/2/16":"Two Kinds of Real",
    "bg/2/17":"Consciousness Is the Clue",
    "bg/2/18":"Temporary Container, Priceless Contents",
    "bg/2/19":"Knowledge Never Licenses Harm",
    "bg/2/20":"Unborn, Unchanging, You",
    "bg/2/21":"Knowledge Decides the Use",
    "bg/2/22":"New Clothes, Same Wearer",
    "bg/2/23":"Untouchable Core",
    "bg/2/24":"Souls Everywhere You Look",
    "bg/2/25":"Invisible, Not Imaginary",
    "bg/2/26":"Even on Your Terms",
    "bg/2/27":"Accept What You Can’t Change",
    "bg/2/28":"From Unseen to Seen to Unseen",
    "bg/2/29":"Amazing, If You Look",
    "bg/2/30":"The Lesson on the Soul, Concluded",
    "bg/2/31":"Your Role Has a Purpose",
    "bg/2/32":"An Unasked-For Opportunity",
    "bg/2/33":"Reputation You Earned",
    "bg/2/34":"Running Isn’t Mercy",
    "bg/2/35":"How It Will Look",
    "bg/2/36":"When the Insults Come",
    "bg/2/37":"Either Way, You Gain",
    "bg/2/38":"Acting Because Kṛṣṇa Wants It",
    "bg/2/39":"From Theory to Practice",
    "bg/2/40":"Never Lost, Never Wasted",
    "bg/2/41":"Water the Root",
    "bg/2/42-43":"Flowery Promises",
    "bg/2/44":"Why the Mind Won’t Fix",
    "bg/2/45":"Above the Tug of War",
    "bg/2/46":"The Lake and the Well",
    "bg/2/47":"Effort Is Yours, Results Are His",
    "bg/2/48":"Balance Is the Skill",
    "bg/2/49":"Don’t Be a Miser With Your Life",
    "bg/2/50":"The Art of All Work",
    "bg/2/51":"An Ocean Shrunk to a Puddle",
    "bg/2/52":"Out of the Thick Forest",
    "bg/2/53":"Unmoved by Flowery Words",
    "bg/2/54":"How Would We Recognise You?",
    "bg/2/55":"Satisfied From Within",
    "bg/2/56":"Steady in Sun and Storm",
    "bg/2/57":"No Rush of Praise, No Crash of Blame",
    "bg/2/58":"Tortoise Mode",
    "bg/2/59":"The Higher Taste",
    "bg/2/60":"Even the Wise Get Pulled",
    "bg/2/61":"Every Sense Engaged",
    "bg/2/62":"How Wanting Turns to Anger",
    "bg/2/63":"The Anger Fog",
    "bg/2/64":"Free Within the Rules",
    "bg/2/65":"Happy Mind, Clear Thinking",
    "bg/2/66":"The Peace Equation",
    "bg/2/67":"One Gust Is Enough",
    "bg/2/68":"Backup From a Stronger Force",
    "bg/2/69":"Awake While Others Sleep",
    "bg/2/70":"Rivers In, Ocean Still",
    "bg/2/71":"Who Owns It, Really?",
    "bg/2/72":"Chapter 2 Debrief: Start Now",
    "bg/3/1":"Spirituality as an Escape Hatch",
    "bg/3/2":"Give Me the One Answer",
    "bg/3/3":"Philosophy and Devotion Together",
    "bg/3/4":"Quitting Isn’t Purifying",
    "bg/3/5":"You Can’t Not Act",
    "bg/3/6":"Fake Calm",
    "bg/3/7":"Sincere Beats Showy",
    "bg/3/8":"Show Up and Do It",
    "bg/3/9":"Work as an Offering",
    "bg/3/10":"The Built-In Upgrade",
    "bg/3/11":"Everyone Plays a Part",
    "bg/3/12":"Taking Without Giving Back",
    "bg/3/13":"Kṛṣṇa’s Plate First",
    "bg/3/14":"The Cycle Behind Your Dinner",
    "bg/3/15":"The Instructions Come From Him",
    "bg/3/16":"Don’t Live in Vain",
    "bg/3/17":"Full From Within",
    "bg/3/18":"No Outside Approval Needed",
    "bg/3/19":"Duty Without the Clinging",
    "bg/3/20":"Someone Is Learning From You",
    "bg/3/21":"Leaders Are Copied",
    "bg/3/22":"Nothing to Gain, Still Working",
    "bg/3/23":"Careful Because Others Copy",
    "bg/3/24":"Follow, Don’t Imitate",
    "bg/3/25":"Same Action, Different Heart",
    "bg/3/26":"Don’t Shake People Up",
    "bg/3/27":"Who Really Did It?",
    "bg/3/28":"Knowing Which Work Is Which",
    "bg/3/29":"Patience With People Still Asleep",
    "bg/3/30":"Like a Cashier Counting Millions",
    "bg/3/31":"Faith Beats Perfection",
    "bg/3/32":"How Envy Blocks the Path",
    "bg/3/33":"You Can’t Repress Your Nature",
    "bg/3/34":"Likes and Dislikes Aren’t the Boss",
    "bg/3/35":"Your Own Part, Even Imperfectly",
    "bg/3/36":"Why Do I Do What I Don’t Want To?",
    "bg/3/37":"The Real Enemy: Selfish Wanting",
    "bg/3/38":"Clean the Mirror",
    "bg/3/39":"A Fire That’s Never Full",
    "bg/3/40":"Where the Enemy Hides",
    "bg/3/41":"Stop It Early",
    "bg/3/42":"The Ladder Inside You",
    "bg/3/43":"Chapter 3 Debrief: Spiritual Strength",
    "bg/4/1":"Older Than Anything You Know",
    "bg/4/2":"When the Chain Breaks",
    "bg/4/3":"Why Arjuna Was Chosen",
    "bg/4/4":"Asking on Everyone’s Behalf",
    "bg/4/5":"He Remembers; We Forget",
    "bg/4/6":"Appearing Like the Sun",
    "bg/4/7":"When Goodness Fades, He Comes",
    "bg/4/8":"He Comes for His Devotees",
    "bg/4/9":"Knowing Who He Really Is",
    "bg/4/10":"From Fear to Love",
    "bg/4/11":"He Matches Your Love",
    "bg/4/12":"Quick Wins, Short Shelf Life",
    "bg/4/13":"Every Role Matters",
    "bg/4/14":"Not Partial, Not Entangled",
    "bg/4/15":"Walking in Their Footsteps",
    "bg/4/16":"Even Experts Get Confused",
    "bg/4/17":"Three Kinds of Doing",
    "bg/4/18":"Busy, Yet Free",
    "bg/4/19":"Burning Up Reactions",
    "bg/4/20":"Best Effort, Then Release",
    "bg/4/21":"Like a Hand Serving the Body",
    "bg/4/22":"Content With Honest Gain",
    "bg/4/23":"Work That Disappears Into Him",
    "bg/4/24":"Same Substance Cures",
    "bg/4/25":"Different Offerings, Different Targets",
    "bg/4/26":"Guard What You Hear",
    "bg/4/27":"Two Directions of the Soul",
    "bg/4/28":"Many Ways to Give",
    "bg/4/29":"Give the Senses a Job",
    "bg/4/30":"The Taste of Sacrifice",
    "bg/4/31":"No Giving, No Happiness",
    "bg/4/32":"Many Paths, One Purpose",
    "bg/4/33":"Knowing Why Changes Everything",
    "bg/4/34":"Approach, Ask, Serve",
    "bg/4/35":"Everyone Belongs to Kṛṣṇa",
    "bg/4/36":"A Boat for Anyone",
    "bg/4/37":"Burned Clean",
    "bg/4/38":"The Ripest Fruit",
    "bg/4/39":"Faith Opens the Door",
    "bg/4/40":"Stuck in Permanent Doubt",
    "bg/4/41":"Doubts Cut, Work Freed",
    "bg/4/42":"Chapter 4 Debrief: Cut the Doubt, Stand Up",
    "bg/5/1":"Quit or Commit?",
    "bg/5/2":"Act as Spirit",
    "bg/5/3":"Renounced Without Leaving",
    "bg/5/4":"Find the Root, Water the Root",
    "bg/5/5":"Two Doors, One Room",
    "bg/5/6":"Busy Hands, Happy Heart",
    "bg/5/7":"Dear to Everyone",
    "bg/5/8-9":"Senses at Work, Self at Rest",
    "bg/5/10":"Like a Lotus Leaf",
    "bg/5/11":"Body, Mind and Senses for Purification",
    "bg/5/12":"Peace in the Offering",
    "bg/5/13":"The City With Nine Gates",
    "bg/5/14":"Not the Real Controller",
    "bg/5/15":"Clouds Over the Sun",
    "bg/5/16":"The Sun Comes Up Inside",
    "bg/5/17":"Everything Aimed at One Target",
    "bg/5/18":"Equal Vision",
    "bg/5/19":"Balance Is a Sign",
    "bg/5/20":"Not Over the Moon, Not Under the Floor",
    "bg/5/21":"The Happiness Within",
    "bg/5/22":"Pleasures With an End Date",
    "bg/5/23":"Surf the Urge",
    "bg/5/24":"The Lamp Within",
    "bg/5/25":"The Deepest Kind of Help",
    "bg/5/26":"Close, Even From Far",
    "bg/5/27-28":"Free From Fear, Anger and Grabbing",
    "bg/5/29":"Chapter 5 Debrief: The Peace Formula",
    "bg/6/1":"The Real Yogī Does the Work",
    "bg/6/2":"Renunciation and Yoga Are One",
    "bg/6/3":"The Yoga Ladder",
    "bg/6/4":"Full, So Not Grabbing",
    "bg/6/5":"Your Mind: Teammate or Saboteur?",
    "bg/6/6":"Conquer It, Befriend It",
    "bg/6/7":"Same in Heat and Cold",
    "bg/6/8":"From Knowing to Realising",
    "bg/6/9":"The Fair Referee",
    "bg/6/10":"Your Kṛṣṇa Space",
    "bg/6/11-12":"Setting Up for Success",
    "bg/6/13-14":"Unafraid, Mind on Kṛṣṇa",
    "bg/6/15":"Where Yoga Is Meant to Lead",
    "bg/6/16":"Balance, Not Extremes",
    "bg/6/17":"A Balanced Day",
    "bg/6/18":"Every Sense With a Job",
    "bg/6/19":"A Flame in Still Air",
    "bg/6/20-23":"The Treasure Nothing Can Take",
    "bg/6/24":"Determined Like the Sparrow",
    "bg/6/25":"Step by Step, by Conviction",
    "bg/6/26":"Bring It Back, Every Time",
    "bg/6/27":"Calm Beyond Passion",
    "bg/6/28":"In Touch with the Supreme",
    "bg/6/29":"Seeing Kṛṣṇa in Everyone",
    "bg/6/30":"Never Lost",
    "bg/6/31":"One Lord in Every Heart",
    "bg/6/32":"In Someone Else’s Shoes",
    "bg/6/33":"“That Sounds Impossible”",
    "bg/6/34":"Harder Than the Wind",
    "bg/6/35":"Practice and Letting Go",
    "bg/6/36":"Fire and Water",
    "bg/6/37":"What If I Fall Off?",
    "bg/6/38":"The Little Cloud’s Worry",
    "bg/6/39":"The Doubt Cutter",
    "bg/6/40":"Nothing Good Is Ever Lost",
    "bg/6/41":"A Fresh Start",
    "bg/6/42":"A Wise Family",
    "bg/6/43":"Kṛṣṇa Saves Your Progress",
    "bg/6/44":"Drawn Like a Magnet",
    "bg/6/45":"The Long Journey Reaches Home",
    "bg/6/46":"Be a Yogī",
    "bg/6/47":"The Highest Yogī",
    "bg/7/1":"How to Know Kṛṣṇa in Full",
    "bg/7/2":"The Knowledge That Unlocks the Rest",
    "bg/7/3":"One in Many Thousands",
    "bg/7/4":"Eight Ingredients of Matter",
    "bg/7/5":"The Driver, Not the Car",
    "bg/7/6":"The Source of Both",
    "bg/7/7":"Pearls on a Thread",
    "bg/7/8":"The Taste of Water",
    "bg/7/9":"The Original Fragrance",
    "bg/7/10":"The Seed of Everything",
    "bg/7/11":"Strength That Protects",
    "bg/7/12":"Above the Weather",
    "bg/7/13":"Behind the Costume",
    "bg/7/14":"Three Strong Ropes",
    "bg/7/15":"Four Traps",
    "bg/7/16":"Four Reasons to Knock",
    "bg/7/17":"Dear Both Ways",
    "bg/7/18":"Every Visitor Is Great",
    "bg/7/19":"Vāsudeva Is Everything",
    "bg/7/20":"Go Straight to the King",
    "bg/7/21":"Free to Choose",
    "bg/7/22":"Every Gift Has One Sender",
    "bg/7/23":"Feed the Stomach",
    "bg/7/24":"His Form Is Forever",
    "bg/7/25":"The Curtain Lifts for Love",
    "bg/7/26":"He Knows Past, Present and Future",
    "bg/7/27":"Off the Seesaw",
    "bg/7/28":"Steady Service",
    "bg/7/29":"The Soul Never Gets Old",
    "bg/7/30":"Knowing Kṛṣṇa Always",
    "bg/8/1":"Seven Big Questions",
    "bg/8/2":"Who Is the Lord of Sacrifice?",
    "bg/8/3":"The Real You",
    "bg/8/4":"The Cosmic Map",
    "bg/8/5":"Practice Makes It Natural",
    "bg/8/6":"Your Mind’s Playlist",
    "bg/8/7":"Both Hands Busy",
    "bg/8/8":"Caterpillar to Butterfly",
    "bg/8/9":"Kṛṣṇa’s Profile",
    "bg/8/10":"Steady by Devotion",
    "bg/8/11":"A Training Ground",
    "bg/8/12":"Guarding the Senses",
    "bg/8/13":"The Sound That Is Kṛṣṇa",
    "bg/8/14":"Easy to Reach",
    "bg/8/15":"The Forever Home",
    "bg/8/16":"The Elevator That Comes Back",
    "bg/8/17":"Brahmā’s Giant Day",
    "bg/8/18":"The Universe Breathes",
    "bg/8/19":"Off the Merry-Go-Round",
    "bg/8/20":"The World That Never Breaks",
    "bg/8/21":"Virtual Tour: Goloka",
    "bg/8/22":"The Only Key Is Love",
    "bg/8/23":"Trust the Pilot",
    "bg/8/24":"The Path of Light",
    "bg/8/25":"A Holiday on the Moon",
    "bg/8/26":"Two Roads",
    "bg/8/27":"Never Bewildered",
    "bg/8/28":"One Step Does It All",
    "bg/9/1":"The Most Confidential Knowledge",
    "bg/9/2":"The King of Knowledge",
    "bg/9/3":"Faith Waters the Root",
    "bg/9/4":"Everywhere Like Sunshine",
    "bg/9/5":"No Heavy Lifting",
    "bg/9/6":"Wind in the Sky",
    "bg/9/7":"Pack Up, Unpack",
    "bg/9/8":"Universes Like Bubbles",
    "bg/9/9":"The Fair Umpire",
    "bg/9/10":"Nature’s Manager",
    "bg/9/11":"Not an Ordinary Boy",
    "bg/9/12":"A Lamp Without Oil",
    "bg/9/13":"Profile of a Great Soul",
    "bg/9/14":"Four Habits of Great Souls",
    "bg/9/15":"Different Distances",
    "bg/9/16":"Kṛṣṇa in Every Part",
    "bg/9/17":"The Family Tree of Everything",
    "bg/9/18":"Twelve Names, One Friend",
    "bg/9/19":"The Weather Controller",
    "bg/9/20":"The Real Prize of Studying",
    "bg/9/21":"When the Points Run Out",
    "bg/9/22":"Kṛṣṇa’s Delivery Promise",
    "bg/9/23":"Every Gift Reaches the Root",
    "bg/9/24":"The Real Enjoyer",
    "bg/9/25":"Where the Compass Points",
    "bg/9/26":"The Smallest Gift",
    "bg/9/27":"Whatever You Do",
    "bg/9/28":"Untangled",
    "bg/9/29":"Fair to All, Close to Friends",
    "bg/9/30":"The Moon Still Shines",
    "bg/9/31":"Say It Loud!",
    "bg/9/32":"Everyone Is Welcome",
    "bg/9/33":"Visiting, Not Living",
    "bg/9/34":"Think, Love, Bow, Worship",
    "bg/10/1":"Six Opulences, Fully Loaded",
    "bg/10/2":"Before the Oldest Sage",
    "bg/10/3":"No Birthday Candles",
    "bg/10/4-5":"The Quality Catalogue",
    "bg/10/6":"The Universe’s Family Tree",
    "bg/10/7":"Know More, Love More",
    "bg/10/8":"The Source Code",
    "bg/10/9":"The Best Conversations",
    "bg/10/10":"Inside Help",
    "bg/10/11":"The Lamp in the Heart",
    "bg/10/12-13":"Arjuna’s Big Yes",
    "bg/10/14":"All True, Every Word",
    "bg/10/15":"Only Kṛṣṇa Knows Kṛṣṇa",
    "bg/10/16":"Asking for Everyone",
    "bg/10/17":"Reminders Everywhere",
    "bg/10/18":"Never Enough Nectar",
    "bg/10/19":"The Endless Treasure Chest",
    "bg/10/20":"Beginning, Middle, End",
    "bg/10/21":"Sky Treasures",
    "bg/10/22":"The Spark of Life",
    "bg/10/23":"Four More Wonders",
    "bg/10/24":"Teacher, Commander, Ocean",
    "bg/10/25":"The Sound Offering",
    "bg/10/26":"Shade, Song and Wisdom",
    "bg/10/27":"The Ocean’s Surprise Gifts",
    "bg/10/28":"The Endless-Milk Cows",
    "bg/10/29":"The Endless Serpent and the Fair Judge",
    "bg/10/30":"Brave Prahlāda",
    "bg/10/31":"Wind, Rāma and Gaṅgā",
    "bg/10/32":"Winning vs Finding the Truth",
    "bg/10/33":"The Letter A",
    "bg/10/34":"Seven Character Jewels",
    "bg/10/35":"Kṛṣṇa’s Favourite Seasons",
    "bg/10/36":"Splendour and Victory",
    "bg/10/37":"Four Great Names",
    "bg/10/38":"Doing Right, Quiet Time, Wisdom",
    "bg/10/39":"The Seed of Everything",
    "bg/10/40":"Just a Sample",
    "bg/10/41":"The Wow Detector",
    "bg/10/42":"One Part Holds Everything",
    "bg/11/1":"The Fog Lifts",
    "bg/11/2":"Lotus Eyes",
    "bg/11/3":"The Proof Request",
    "bg/11/4":"Only If You Think I’m Ready",
    "bg/11/5":"A Thousand Colours",
    "bg/11/6":"Never Seen Before",
    "bg/11/7":"Everything in One Place",
    "bg/11/8":"The Gift of Divine Eyes",
    "bg/11/9":"And Then He Showed It",
    "bg/11/10-11":"Dressed in Wonder",
    "bg/11/12":"A Thousand Suns at Once",
    "bg/11/13":"Planets of Gold and Jewels",
    "bg/11/14":"Goosebumps and Folded Hands",
    "bg/11/15":"From Serpent Bed to Lotus",
    "bg/11/16":"No Edges Anywhere",
    "bg/11/17":"Crowns of Light",
    "bg/11/18":"“This Is What I Believe”",
    "bg/11/19":"Sun and Moon for Eyes",
    "bg/11/20":"Filling Every Direction",
    "bg/11/21":"“Svasti! May All Be Well!”",
    "bg/11/22":"Everyone Watching in Wonder",
    "bg/11/23":"Honest About Feelings",
    "bg/11/24":"Getting Steady Again",
    "bg/11/25":"“Please Be Kind to Me”",
    "bg/11/26-27":"Kṛṣṇa Knows How the Story Ends",
    "bg/11/28":"Every River Reaches the Ocean",
    "bg/11/29":"Stop and Think, Little Moth",
    "bg/11/30":"Light That Reaches Everywhere",
    "bg/11/31":"“Please Tell Me Who You Are”",
    "bg/11/32":"“I Am Time”",
    "bg/11/33":"Just an Instrument",
    "bg/11/34":"Don’t Worry, Do Your Part",
    "bg/11/35":"Bowing Again and Again",
    "bg/11/36":"The Whole World Rejoices",
    "bg/11/37":"Why Even Brahmā Bows",
    "bg/11/38":"The Knower and the Known",
    "bg/11/39":"A Thousand Bows",
    "bg/11/40":"Bows From Every Side",
    "bg/11/41-42":"“I’m Sorry, My Dear Friend”",
    "bg/11/43":"Father and First Teacher",
    "bg/11/44":"Love Stays After a Mistake",
    "bg/11/45":"Glad and Wobbly at Once",
    "bg/11/46":"The Four-Armed Form",
    "bg/11/47":"A Happy Gift",
    "bg/11/48":"The Missing Ingredient",
    "bg/11/49":"“Don’t Be Afraid, My Friend”",
    "bg/11/50":"Back to His Beautiful Form",
    "bg/11/51":"“Now I Feel Like Me Again”",
    "bg/11/52":"The Most Precious Sight",
    "bg/11/53":"Not by Books Alone",
    "bg/11/54":"Know, See, Come Close",
    "bg/11/55":"Work for Kṛṣṇa, Be Kind to All",
    "bg/12/1":"Person or Light?",
    "bg/12/2":"Every Job a Gift",
    "bg/12/3-4":"The Long Road Also Arrives",
    "bg/12/5":"The Official Post Box",
    "bg/12/6-7":"Kṛṣṇa Comes to Get Us",
    "bg/12/8":"Plan A: Mind on Kṛṣṇa",
    "bg/12/9":"Plan B: Practise",
    "bg/12/10":"Plan C: Help Kṛṣṇa’s Work",
    "bg/12/11":"Plan D: Give the Fruits Away",
    "bg/12/12":"Slow Path, Direct Path",
    "bg/12/13-14":"A Heart Kṛṣṇa Loves",
    "bg/12/15":"Calm Inside, Kind Outside",
    "bg/12/16":"Clean, Skilful, Carefree",
    "bg/12/17":"Steady When You Win or Lose",
    "bg/12/18-19":"Hot or Cold, Praise or Blame",
    "bg/12/20":"Very, Very Dear",
    "bg/13/1-2":"The Field and Its Knower",
    "bg/13/3":"Two Knowers in Every Body",
    "bg/13/4":"Six Questions",
    "bg/13/5":"Many Witnesses Agree",
    "bg/13/6-7":"What the Body Is Made Of",
    "bg/13/8-12":"The Twenty Habits of a Wise Heart",
    "bg/13/13":"The Soul Has No Birthday",
    "bg/13/14":"Hands and Ears Everywhere",
    "bg/13/15":"The Caretaker of Everyone",
    "bg/13/16":"Far as the Stars, Near as a Heartbeat",
    "bg/13/17":"One Sun Above Every Town",
    "bg/13/18":"The Light Behind All Lights",
    "bg/13/19":"Halfway Checkpoint",
    "bg/13/20":"Two Energies, No Beginning",
    "bg/13/21":"Nature Supplies, the Soul Chooses",
    "bg/13/22":"Swapping Suits",
    "bg/13/23":"The Friend Who Watches Over You",
    "bg/13/24":"The Map Home",
    "bg/13/25":"Different Doors, Same Home",
    "bg/13/26":"Just Listen!",
    "bg/13/27":"Suit Plus Astronaut",
    "bg/13/28":"Seeing Three at Once",
    "bg/13/29":"Kṛṣṇa in Everyone Keeps My Mind Kind",
    "bg/13/30":"The Body Machine",
    "bg/13/31":"One Big Family of Souls",
    "bg/13/32":"The Soul Never Gets Stuck",
    "bg/13/33":"Like the Sky",
    "bg/13/34":"A Little Sun Inside",
    "bg/13/35":"Eyes of Knowledge",
    "bg/14/1":"The Best Knowledge, Again",
    "bg/14/2":"Still You, Forever",
    "bg/14/3":"Who Puts Life in Nature?",
    "bg/14/4":"Father of Every Creature",
    "bg/14/5":"Three Modes Running",
    "bg/14/6":"Focus Mode",
    "bg/14/7":"Hustle Mode",
    "bg/14/8":"Low-Power Mode",
    "bg/14/9":"What Each Mode Pulls Toward",
    "bg/14/10":"The Modes Keep Switching",
    "bg/14/11":"Every Gate Lit Up",
    "bg/14/12":"The Never-Full Basket",
    "bg/14/13":"Switching On the Lamp",
    "bg/14/14":"Goodness Points Upward",
    "bg/14/15":"Choose Good Company",
    "bg/14/16":"What Kind of Fruit?",
    "bg/14/17":"Three Factories",
    "bg/14/18":"Up, Middle, Down",
    "bg/14/19":"Seeing Behind the Stage",
    "bg/14/20":"Nectar, Even Now",
    "bg/14/21":"Three Sharp Questions",
    "bg/14/22-25":"Steady Through Every Mode",
    "bg/14/26":"The One Way Above",
    "bg/14/27":"The Source of Happiness",
    "bg/15/1":"The Tree With Roots in the Sky",
    "bg/15/2":"Branches, Twigs and Watering",
    "bg/15/3-4":"Tracing the Root",
    "bg/15/5":"Packing for Kṛṣṇa’s Kingdom",
    "bg/15/6":"The Home That Shines by Itself",
    "bg/15/7":"Forever Part of Kṛṣṇa",
    "bg/15/8":"What the Breeze Carries",
    "bg/15/9":"A Clean Window",
    "bg/15/10":"Trained Eyes",
    "bg/15/11":"More Than Stretching",
    "bg/15/12":"Where Light Comes From",
    "bg/15/13":"Who Holds the Planets?",
    "bg/15/14":"The Fire Within",
    "bg/15/15":"The Helper in Your Heart",
    "bg/15/16":"Changing Here, Never-Changing There",
    "bg/15/17":"The One Who Holds Everyone",
    "bg/15/18":"Puruṣottama, the Very Best",
    "bg/15/19":"Know Him, Love Him",
    "bg/15/20":"The Most Secret Treasure",
    "bg/16/1-3":"Twenty-Six Divine Qualities",
    "bg/16/4":"Six Habits That Pull Down",
    "bg/16/5":"“Don’t Worry, Arjuna!”",
    "bg/16/6":"Two Ways of Living",
    "bg/16/7":"Clean Outside, Clean Inside",
    "bg/16/8":"Not by Accident!",
    "bg/16/9":"Clever Hands That Help",
    "bg/16/10":"The Never-Full Cup",
    "bg/16/11-12":"Worries Without End",
    "bg/16/13-15":"“Mine, Mine, Mine!”",
    "bg/16/16":"Untangling the Knots",
    "bg/16/17":"For Kṛṣṇa, Not for Show",
    "bg/16/18":"Kṛṣṇa Lives in Every Heart",
    "bg/16/19":"Kṛṣṇa Is in Charge",
    "bg/16/20":"Kṛṣṇa Hates No One",
    "bg/16/21":"Three Gates to Keep Shut",
    "bg/16/22":"The Road Past the Gates",
    "bg/16/23":"Knowing and Doing",
    "bg/16/24":"Kṛṣṇa’s Book Is My Guide",
    "bg/17/1":"Arjuna’s Big Question About Faith",
    "bg/17/2":"Three Shades of Faith",
    "bg/17/3":"Made of Trust",
    "bg/17/4":"Where Your Worship Goes",
    "bg/17/5-6":"No Self-Made Hardships",
    "bg/17/7":"The Sorting Station",
    "bg/17/8":"Food That Builds",
    "bg/17/9":"Calm at the Table",
    "bg/17/10":"Prasāda Power",
    "bg/17/11":"A Gift With No Price Tag",
    "bg/17/12":"The Applause Meter",
    "bg/17/13":"The Missing Pieces",
    "bg/17/14":"Body Habits for Kṛṣṇa",
    "bg/17/15":"The Word Recipe",
    "bg/17/16":"Tuning the Mind",
    "bg/17/17":"A Three-Part Gift",
    "bg/17/18":"The Praise Balloon",
    "bg/17/19":"Kind and Safe",
    "bg/17/20":"The Perfect Delivery",
    "bg/17/21":"The Grumble Meter",
    "bg/17/22":"Giving With Respect",
    "bg/17/23":"Three Words That Point Home",
    "bg/17/24":"The Start Button",
    "bg/17/25":"Destination Pin: Tat",
    "bg/17/26-27":"The Sat Stamp",
    "bg/17/28":"Faith Is the Glue",
    "bg/18/1":"The Season Finale",
    "bg/18/2":"Unplug and Hand Over",
    "bg/18/3":"The Debate Club",
    "bg/18/4":"The Final Word",
    "bg/18/5":"The Heart Wash",
    "bg/18/6":"Duty Without Expectation",
    "bg/18/7":"Don’t Drop the Baton",
    "bg/18/8":"The Climbing Wall",
    "bg/18/9":"Duty in Goodness",
    "bg/18/10":"Neither Hate Nor Cling",
    "bg/18/11":"Give Up Fruits, Not Work",
    "bg/18/12":"No Receipts",
    "bg/18/13":"Behind the Scenes",
    "bg/18/14":"The Film Crew",
    "bg/18/15":"Body, Mind and Speech",
    "bg/18/16":"Roll the Credits",
    "bg/18/17":"Free From False Ego",
    "bg/18/18":"Three Sparks, Three Parts",
    "bg/18/19":"Three Stations",
    "bg/18/20":"One Current, Many Bulbs",
    "bg/18/21":"Covers and Stories",
    "bg/18/22":"One Puzzle Piece",
    "bg/18/23":"The Steady Clock",
    "bg/18/24":"Revving the Engine",
    "bg/18/25":"The Pause Button",
    "bg/18/26":"The Marathon Runner",
    "bg/18/27":"The Rollercoaster Heart",
    "bg/18/28":"Tomorrow’s Mountain",
    "bg/18/29":"Navigator and Anchor",
    "bg/18/30":"The Labelled Map",
    "bg/18/31":"The Blurry Signpost",
    "bg/18/32":"Mirror Writing",
    "bg/18/33":"Deep Roots",
    "bg/18/34":"The Prize Magnet",
    "bg/18/35":"The Stuck Song",
    "bg/18/36":"Chewing the Chewed",
    "bg/18/37":"Scales Before Songs",
    "bg/18/38":"The Dizzy Ride",
    "bg/18/39":"The Couch Magnet",
    "bg/18/40":"Waves on Every Shore",
    "bg/18/41":"One Team, Many Positions",
    "bg/18/42":"The Teacher’s Toolkit",
    "bg/18/43":"The Protector’s Qualities",
    "bg/18/44":"Fields, Cows and Helping Hands",
    "bg/18/45":"Play Your Position",
    "bg/18/46":"A Garland of Work",
    "bg/18/47":"My Own Handwriting",
    "bg/18/48":"Roses Have Thorns",
    "bg/18/49":"The Library Book",
    "bg/18/50":"The Summit Map",
    "bg/18/51-53":"The Light Backpack",
    "bg/18/54":"Full Battery",
    "bg/18/55":"Knowing a Friend",
    "bg/18/56":"The All-Access Pass",
    "bg/18/57":"The Co-Pilot",
    "bg/18/58":"The Bridge",
    "bg/18/59":"The Coach’s Plan",
    "bg/18/60":"Feather or Bird?",
    "bg/18/61":"The Friend Who Remembers Everything",
    "bg/18/62":"Home Base",
    "bg/18/63":"The Invitation",
    "bg/18/64":"The Best-Friend Letter",
    "bg/18/65":"Four Moves of Love",
    "bg/18/66":"The Safety Net",
    "bg/18/67":"The Treasure Case",
    "bg/18/68":"The Story Chain",
    "bg/18/69":"Kṛṣṇa’s Favourite Messenger",
    "bg/18/70":"Study as an Offering",
    "bg/18/71":"The Listening Gift",
    "bg/18/72":"The Understanding Check",
    "bg/18/73":"Found the Lost Key",
    "bg/18/74":"A Sky Full of Stars",
    "bg/18/75":"The Live Broadcast",
    "bg/18/76":"The Song That Gets Sweeter",
    "bg/18/77":"The Kaleidoscope",
    "bg/18/78":"Wherever Kṛṣṇa Is",
    "sb/1/1/1":"Origin Story",
    "sb/1/1/2":"The Motive Test",
    "sb/1/1/3":"Rasa: The Taste Everyone Seeks",
    "sb/1/1/4":"Why Serve the Centre?",
    "sb/1/1/5":"The Art of the Respectful Question",
    "sb/1/1/6":"Character Before the Microphone",
    "sb/1/1/7":"Defend It With Knowledge",
    "sb/1/1/8":"Teachability",
    "sb/1/1/9":"The Ultimate Good",
    "sb/1/1/10":"Symptoms of the Iron Age",
    "sb/1/1/11":"What Truly Satisfies",
    "sb/1/1/12":"The Purpose of the Descent",
    "sb/1/1/13":"The Chain of Transmission",
    "sb/1/1/14":"A Name With Real Power",
    "sb/1/1/15":"The Mentor Effect",
    "sb/1/1/16":"The Missing Ingredient in Peace",
    "sb/1/1/17":"Enjoy, Renounce or Serve?",
    "sb/1/1/18":"Freedom Without Strings",
    "sb/1/1/19":"Static News, Dynamic News",
    "sb/1/1/20":"The Hidden Godhead",
    "sb/1/1/21":"Read the Age, Choose the Method",
    "sb/1/1/22":"Crossing the Ocean of Kali",
    "sb/1/1/23":"The Succession Question",
    "sb/3/3/1":"The Worthy Son Test","sb/3/3/2":"The Gratitude Ledger","sb/3/3/3":"Who Gets to Choose?","sb/3/3/4":"Meet the Bar, Drop the Ego","sb/3/3/5":"The Misjudgement","sb/3/3/6":"Nature, Nurture, Narakāsura","sb/3/3/7":"Rejected by All, Accepted by One","sb/3/3/8":"Personal, Not Generic","sb/3/3/9":"Legacy by Design","sb/3/3/10":"Be the Instrument","sb/3/3/11":"Do It, or Delegate It?","sb/3/3/12":"Strength That Shook the Earth","sb/3/3/13":"The Advisors Who Sank Him","sb/3/3/14":"Is the Earth Overcrowded?","sb/3/3/15":"Individual, Not Independent","sb/3/3/16":"Why Integrity Should Lead","sb/3/3/17":"The Soul Behind the Body","sb/3/3/18":"Leadership Under a Higher Will","sb/3/3/19":"Detached, Not Disengaged","sb/3/3/20":"Character Is the Real Wealth","sb/3/3/21":"Affection Isn’t Weakness","sb/3/3/22":"Life in Stages","sb/3/3/23":"Knowing by Serving","sb/3/3/24":"The Cost of Disrespect","sb/3/3/25":"Trusting a Plan You Can’t See","sb/3/3/26":"The Debt of Gratitude","sb/3/3/27":"Qualities, Not Birth","sb/3/3/28":"Can a Factory Make Food?"
  };
  const SPRINT={
    1:["Before acting, Arjuna asked Kṛṣṇa to place the chariot between the two sides so he could see the whole field (1.21–22).","Spend the first two minutes writing exactly what the task needs. Then work."],
    2:["Arjuna stopped arguing and asked Kṛṣṇa to teach him (2.7).","Pick the hardest task first, and write down one question to ask a teacher about it."],
    3:["Kṛṣṇa says He works so that others can follow His example (3.21–24).","Do the task you would want a younger student to copy, start to finish, with your phone in another room."],
    4:["Knowledge is received by hearing from a teacher, inquiring and serving (4.34).","Study from one trusted source for the whole block. No tab-hopping."],
    5:["One who works without attachment stays untouched, like a lotus leaf on water (5.10).","Work the full block without checking marks, likes or messages."],
    6:["The mind is restless, but practice and detachment steady it (6.35).","Each time your mind wanders, write the distraction on a ‘parked’ list and return."],
    7:["Kṛṣṇa says He is the ability in human beings (7.8).","Start with one line: ‘Kṛṣṇa, this effort is for You.’ Then begin."],
    8:["What we remember in the end comes from what we practise all along (8.6).","Spend the first five minutes reviewing yesterday’s notes, then learn something new."],
    9:["Whatever you do, offer it to Kṛṣṇa (9.27).","Pick a dull task and do it carefully, as an offering."],
    10:["Kṛṣṇa gives understanding to those who serve Him with love (10.10).","Before starting, write who this work will help."],
    11:["Kṛṣṇa asked Arjuna to be His instrument (11.33).","Do your part fully, then stop checking the result."],
    12:["If you can’t take the highest step yet, take the next step you can (12.9–11).","Shrink the task to its smallest next step and finish that first."],
    13:["Humility, patience and steadiness are counted as real knowledge (13.8–12).","Work on your weakest topic, not your favourite one."],
    14:["Ignorance shows up as laziness and delay (14.8).","Start within sixty seconds of deciding. No ‘five more minutes’."],
    15:["Cut the tangled tree of attachment with detachment (15.3).","Remove one tangle before you start: log out, mute, or move the phone."],
    16:["Determination and self-control are divine qualities (16.1–3).","Set the timer and keep going until it ends."],
    17:["Speech that is truthful, pleasing and beneficial is an austerity (17.15).","Silent sprint: no chatting, messaging or commenting until the timer ends."],
    18:["Arjuna said his doubts were gone and he would act, and he did (18.73).","Decide, start, finish. No second-guessing during the block."]
  };
  const MANTRA="Hare Kṛṣṇa Hare Kṛṣṇa Kṛṣṇa Kṛṣṇa Hare Hare / Hare Rāma Hare Rāma Rāma Rāma Hare Hare";
  const defs={},loading={};
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const pad=n=>String(n).padStart(2,"0");
  const label=key=>{const p=key.split("/");if(p[0]==="sb")return "SB "+p.slice(1).map(pad).join(".");const [,c,v]=p;return "BG "+pad(c)+"."+v.split("-").map(pad).join("–")};
  const file=key=>{const p=key.split("/");if(p[0]==="sb")return BASE+"sb/"+pad(p[1])+"/"+pad(p[2])+"/"+p[3]+".js?v="+VER;const [,c,v]=p;return BASE+"bg/"+pad(c)+"/"+v+".js?v="+VER};
  const order=Object.keys(DONE);
  const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k)||"null");return v==null||typeof v!=="object"||Array.isArray(v)!==Array.isArray(d)?d:v}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
  const G={owned:"pie108.ta.mastered",sprint:"pie108.ta.sprints",reset:"pie108.ta.resets"};
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const perm=(n,off=1)=>{const m=[2,5,7,3,11,13,1].find(x=>gcd(x,n)===1&&(n<3||x%n!==1));return [...Array(n).keys()].map(i=>(i*(m||1)+off)%n)};
  const match=(key,id)=>id===PERSONA&&Object.prototype.hasOwnProperty.call(DONE,key);
  const chip=(key,id)=>match(key,id)?'<span class="chip ok">🎯 '+esc(DONE[key])+' · Take the challenge</span>':"";
  const html=(key,id)=>match(key,id)?'<section id="pie-achievers" class="pie-ta" data-ta-key="'+esc(key)+'" aria-labelledby="pie-ta-title" lang="en"><p class="ta-load" role="status">Opening the Teen Achievers lesson…</p></section>':"";
  function define(key,spec){defs[key]=spec}
  function load(key){
    if(defs[key])return Promise.resolve(defs[key]);
    if(loading[key])return loading[key];
    return loading[key]=new Promise((res,rej)=>{const s=document.createElement("script");s.src=file(key);s.async=true;
      s.onload=()=>defs[key]?res(defs[key]):rej(new Error("missing"));s.onerror=()=>{delete loading[key];rej(new Error("load"))};document.head.appendChild(s)});
  }
  const dstr=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
  const weekDays=()=>{const t=new Date();const m=new Date(t);m.setDate(t.getDate()-((t.getDay()+6)%7));return [...Array(7).keys()].map(i=>{const d=new Date(m);d.setDate(m.getDate()+i);return d})};
  const DAYN=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const STANCE=[["agree","Agree"],["unsure","Not sure yet"],["disagree","Disagree"]];
  const RUBRIC=[["logic","Logic","Does my answer actually follow?"],["evidence","Evidence","Did I use the verse or purport?"],["respect","Respect","Would I say it the same way to a friend who disagrees?"]];
  const CRIT=[["now","Feels good now"],["grow","Builds who I want to be"],["fit","Fits this verse"]];
  const MINS=[15,25,45];
  const VERDICT=[["yes","Supported"],["mixed","Mixed"],["no","Not yet"]];
  const RESET=[["Stop and name it","Say to yourself what is happening: “I’m panicking”, “I’m angry”, “I’m about to scroll for an hour.” Naming it puts you back in charge."],
    ["Say the mahā-mantra once, slowly","Quietly, or just in your mind: "+MANTRA+". Kṛṣṇa’s name is the anchor; you don’t have to fix your feelings first."],
    ["Choose the next right action","Not the whole plan. One action: open the book, send the honest reply, put the phone down. Then do it."]];

  function render(root,s){
    const key=s.key,LK="pie108.ta."+key.split("/").slice(1).join(".");
    const st=Object.assign({bq:{},lock:{},cx:{},la:{},dm:{},pf:{}},store.get(LK,{}));
    ["bq","lock","cx","la","dm","pf"].forEach(k=>{if(!st[k]||typeof st[k]!=="object"||Array.isArray(st[k]))st[k]={}});
    if(!st.cx.r||typeof st.cx.r!=="object"||Array.isArray(st.cx.r))st.cx.r={};
    if(!Array.isArray(st.la.seen))st.la.seen=[];
    if(!st.dm.sc||typeof st.dm.sc!=="object"||Array.isArray(st.dm.sc))st.dm.sc={};
    if(!Array.isArray(st.pf.days))st.pf.days=[];
    const save=()=>store.set(LK,st);
    const q=sel=>root.querySelector(sel),qa=sel=>[...root.querySelectorAll(sel)];
    const bo=order.filter(k=>k.split("/")[0]===key.split("/")[0]),idx=bo.indexOf(key),prev=bo[idx-1],next=bo[idx+1];
    const c=+key.split("/")[1];const SP=s.sprint||SPRINT[c]||SPRINT[1];
    const sec=(id,letter,word,title,sub)=>'<div class="ta-sechead" id="ta-'+id+'"><span class="ta-letter" aria-hidden="true">'+letter+'</span><div><div class="ta-kicker">'+word+'</div><h3>'+title+'</h3>'+(sub?'<p class="ta-sub">'+sub+'</p>':"")+'</div></div>';
    const b=s.setup;
    const meanOrder=perm(s.words.length,2);
    /* ---------- markup ---------- */
    let h='<header class="ta-hero"><div class="ta-tag">'+esc(label(key))+' · Persona 04 · Teen Achievers · Ages 14–18 · C-A-P</div>'+
      '<h2 id="pie-ta-title">'+s.title+'</h2><p class="ta-hook">'+s.hook+'</p>'+
      '<div class="ta-file"><div class="ta-filehead"><span>Case file</span><span>'+b.place+'</span></div><p><b>'+b.speaker+'</b> to <b>'+b.listener+'</b>: '+b.scene+'</p>'+
      (s.line?'<p class="ta-line"><span>Key line</span> '+s.line+'</p>':"")+'</div>'+
      '<nav class="ta-jump" aria-label="Lesson parts"><button type="button" data-ta-jump="c">C · Challenge</button><button type="button" data-ta-jump="a">A · Autonomy</button><button type="button" data-ta-jump="p">P · Proof</button></nav></header>';
    /* C — Intellectual Challenge */
    h+='<section class="ta-part" aria-labelledby="ta-c-h">'+sec("c","C","Intellectual challenge","<span id=\"ta-c-h\">Think harder than the feed</span>","Take a position, lock the concepts, read the source, then defend your view.");
    h+='<div class="ta-block ta-bq"><h4>🎯 The big question</h4><p class="ta-q">'+s.bq+'</p><p class="ta-sub">Pick a position before you study the verse. You can change it later; that is what thinking is.</p>'+
      '<div class="ta-pills" role="group" aria-label="My position">'+STANCE.map(([k,l])=>'<button type="button" data-ta-stance="'+k+'" aria-pressed="false">'+l+'</button>').join("")+'</div>'+
      '<label class="ta-field"><span>My reason, in a sentence or two</span><textarea data-ta-why rows="2" maxlength="500" placeholder="Because…"></textarea></label><p class="ta-fb" data-ta-bqfb role="status"></p></div>';
    h+='<div class="ta-block"><h4>🔐 Concept lock</h4><p class="ta-sub">Match each Sanskrit word to its meaning, then lock it in. Meanings come from Vedabase’s word-for-word list.</p><div class="ta-locks">'+
      s.words.map((w,i)=>'<div class="ta-lock" data-ta-lock="'+i+'"><label><span lang="sa">'+w.sa+'</span><select data-ta-sel="'+i+'" aria-label="Meaning of '+esc(w.sa)+'"><option value="">Choose a meaning…</option>'+meanOrder.map(j=>'<option value="'+j+'">'+esc(s.words[j].means)+'</option>').join("")+'</select></label><button type="button" class="ta-btn ta-small" data-ta-try="'+i+'">Lock</button><span class="ta-lk" data-ta-lk aria-hidden="true"></span></div>').join("")+
      '</div><p class="ta-fb" data-ta-lockfb role="status"></p></div>';
    h+='<aside class="ta-source" aria-label="What Śrīla Prabhupāda explains"><h4>'+(s.purport.head||"📚 Primary source · Śrīla Prabhupāda’s purport")+'</h4><p>'+s.purport.intro+'</p><ol>'+s.purport.points.map(p=>'<li>'+p+'</li>').join("")+'</ol><small>A summary in plain words, not a quotation. <a href="'+s.source+'" target="_blank" rel="noopener">Read the full purport on Vedabase ↗</a></small></aside>';
    h+='<div class="ta-block"><h4>⚖️ Cross-examination</h4><p class="ta-obj"><span>The objection</span>“'+s.cross.objection+'”</p>'+
      '<label class="ta-field"><span>Your rebuttal. Write it before you look.</span><textarea data-ta-reb rows="3" maxlength="800" placeholder="Here is why that doesn’t hold…"></textarea></label>'+
      '<button type="button" class="ta-btn" data-ta-reveal disabled>Reveal the purport’s angle</button><p class="ta-fb" data-ta-cxfb role="status"></p>'+
      '<div class="ta-ans" data-ta-ans hidden><p><b>The purport’s angle:</b> '+s.cross.answer+'</p><p class="ta-sub">Score your own rebuttal honestly. Nobody else sees this.</p>'+
      RUBRIC.map(([k,l,hint])=>'<div class="ta-rub"><p><b>'+l+'</b> <span>'+hint+'</span></p><div class="ta-pills" role="group" aria-label="'+l+'">'+[1,2,3].map(n=>'<button type="button" data-ta-rub="'+k+'" data-n="'+n+'" aria-pressed="false">'+["Weak","Solid","Sharp"][n-1]+'</button>').join("")+'</div></div>').join("")+
      '</div></div>';
    h+='</section>';
    /* A — Autonomy */
    h+='<section class="ta-part" aria-labelledby="ta-a-h">'+sec("a","A","Autonomy in application","<span id=\"ta-a-h\">Your call. Run the analysis.</span>","Nobody hands you the answer. Find the cracks, score the options, decide.");
    h+='<div class="ta-block"><h4>🧪 Life audit · stress test</h4><p class="ta-case">'+s.audit.case+'</p><p class="ta-sub">On paper this looks like success. Open each crack to see which part of the verse it breaks.</p><div class="ta-cracks">'+
      s.audit.cracks.map((k,i)=>'<div class="ta-crack" data-ta-crack="'+i+'"><button type="button" data-ta-open="'+i+'" aria-expanded="false"><span>Crack '+(i+1)+'</span> '+k.c+'</button><p data-ta-v hidden><b>Breaks:</b> '+k.v+'</p></div>').join("")+
      '</div><label class="ta-field"><span>Rewrite one decision they could make tomorrow</span><textarea data-ta-fix rows="2" maxlength="400" placeholder="Tomorrow they could…"></textarea></label><p class="ta-fb" data-ta-lafb role="status"></p></div>';
    const dmOrder=perm(s.matrix.opts.length,1);
    h+='<div class="ta-block"><h4>📐 Decision matrix</h4><p class="ta-sit">'+s.matrix.situation+'</p><p class="ta-sub">Score every option from 1 (low) to 5 (high) on each line. Then compare your totals with the verse.</p>'+
      '<div class="ta-mx" role="table" aria-label="Decision matrix"><div class="ta-mxrow ta-mxhead" role="row"><span role="columnheader">Option</span>'+CRIT.map(([,l])=>'<span role="columnheader">'+l+'</span>').join("")+'<span role="columnheader">Total</span></div>'+
      dmOrder.map(o=>'<div class="ta-mxrow" role="row" data-ta-row="'+o+'"><span role="cell" class="ta-mxopt">'+s.matrix.opts[o]+'</span>'+CRIT.map(([k,l])=>'<span role="cell"><select data-ta-sc="'+o+'.'+k+'" aria-label="'+esc(l)+' score"><option value="">–</option>'+[1,2,3,4,5].map(n=>'<option value="'+n+'">'+n+'</option>').join("")+'</select></span>').join("")+'<span role="cell" class="ta-tot" data-ta-tot="'+o+'">–</span></div>').join("")+
      '</div><button type="button" class="ta-btn" data-ta-verdict disabled>Reveal the verse’s reading</button><p class="ta-fb" data-ta-dmfb role="status"></p><p class="ta-read" data-ta-read hidden><b>The verse’s reading:</b> '+s.matrix.verdict+'</p></div>';
    h+='</section>';
    /* P — Pragmatic proof */
    h+='<section class="ta-part" aria-labelledby="ta-p-h">'+sec("p","P","Pragmatic proof","<span id=\"ta-p-h\">Test it in real life</span>","Ideas are cheap. Run the sprint, keep the reset ready, collect the evidence.");
    h+='<div class="ta-block ta-sprint"><h4>⏱️ Deadline sprint</h4><p><b>Precedent from the '+(key.startsWith("sb/")?"Bhāgavatam":"Gītā")+':</b> '+SP[0]+'</p><p><b>Sprint rule:</b> '+SP[1]+'</p>'+
      '<label class="ta-field"><span>The one task for this sprint</span><input type="text" data-ta-task maxlength="120" placeholder="For example: chemistry questions 1 to 10"></label>'+
      '<div class="ta-pills" role="group" aria-label="Sprint length">'+MINS.map(m=>'<button type="button" data-ta-min="'+m+'" aria-pressed="false">'+m+' min</button>').join("")+'</div>'+
      '<p class="ta-clock" data-ta-clock aria-live="off">25:00</p><div class="ta-row"><button type="button" class="ta-btn" data-ta-start>Start</button><button type="button" class="ta-btn ta-ghost" data-ta-pause>Pause</button><button type="button" class="ta-btn ta-ghost" data-ta-reset>Reset</button><button type="button" class="ta-btn ta-ghost" data-ta-log>I finished a sprint</button></div>'+
      '<p class="ta-fb" data-ta-spfb role="status"></p><div class="ta-week" role="group" aria-label="Sprints this week"></div><p class="ta-sub">Take a real break after each sprint: water, a stretch, a walk. Rest is part of the work.</p></div>';
    h+='<div class="ta-block ta-reset"><h4>🔁 Reset anchor</h4><p class="ta-sub">For exam nerves, a heated chat or a scroll spiral. Three steps, under a minute.</p><ol class="ta-steps">'+
      RESET.map(([t,d],i)=>'<li data-ta-step="'+i+'"><button type="button" data-ta-st="'+i+'" aria-expanded="false">'+(i+1)+' · '+t+'</button><p hidden>'+d+'</p></li>').join("")+
      '</ol><button type="button" class="ta-btn ta-ghost ta-small" data-ta-used>I used my reset</button><p class="ta-fb" data-ta-rsfb role="status"></p></div>';
    h+='<div class="ta-block"><h4>🔬 Proof protocol</h4><dl class="ta-pp"><dt>Hypothesis</dt><dd>'+s.proof.hyp+'</dd><dt>Three-day test</dt><dd>'+s.proof.test+'</dd><dt>What to measure</dt><dd>'+s.proof.measure+'</dd></dl>'+
      '<div class="ta-days" role="group" aria-label="Test days">'+[1,2,3].map(n=>'<label class="ta-check"><input type="checkbox" data-ta-day="'+n+'"> Day '+n+' done</label>').join("")+'</div><p class="ta-fb" data-ta-pffb role="status"></p>'+
      '<label class="ta-field"><span>My evidence: what actually happened?</span><textarea data-ta-ev rows="2" maxlength="600"></textarea></label>'+
      '<div class="ta-pills" role="group" aria-label="My verdict">'+VERDICT.map(([k,l])=>'<button type="button" data-ta-vd="'+k+'" aria-pressed="false">'+l+'</button>').join("")+'</div>'+
      '<p class="ta-sub">“Not yet” is a real result. Adjust the test and run it again.</p></div>';
    h+='<div class="ta-block ta-board"><h4>🏆 Mastery board</h4><ul class="ta-checks">'+
      ["Take a position","Lock every concept","Cross-examine and score","Run the stress test","Score the matrix","Start the proof (Day 1)"].map((t,i)=>'<li data-ta-c'+(i+1)+'>'+t+'</li>').join("")+'</ul>'+
      '<p class="ta-closed" data-ta-closed hidden>'+s.badge+'</p>'+
      '<div class="ta-recheck" data-ta-recheck hidden><p><b>Back to the big question.</b> After all that, where do you stand now?</p><div class="ta-pills" role="group" aria-label="My position now">'+STANCE.map(([k,l])=>'<button type="button" data-ta-after="'+k+'" aria-pressed="false">'+l+'</button>').join("")+'</div><p class="ta-fb" data-ta-afterfb role="status"></p></div>'+
      '<div class="ta-stats"><div><b data-ta-s1></b> lessons mastered</div><div><b data-ta-s2></b> sprints this week</div><div><b data-ta-s3></b> resets used</div></div>'+
      '<div class="ta-nav">'+(prev?'<button type="button" class="ta-btn ta-ghost" data-ta-go="'+prev+'">◀ '+esc(label(prev))+'</button>':'')+
      (next?'<button type="button" class="ta-btn ta-ghost" data-ta-go="'+next+'">'+esc(label(next))+' ▶</button>':(key==="bg/18/78"?'<small>🏁 You finished the Bhagavad-gītā. Well done, Teen Achiever.</small>':'<small>More Teen Achievers lessons are on the way.</small>'))+'</div></div>';
    h+='</section>';
    h+='<div class="ta-note"><h3>For parents & mentors</h3>'+s.note.paras.map(p=>'<p>'+p+'</p>').join("")+'<p><a href="'+s.source+'" target="_blank" rel="noopener">Read the original verse, word meanings, translation and purport on Vedabase ↗</a></p><small>No account, microphone or AI service is needed. Progress stays in this browser when storage is available.</small></div>';
    root.innerHTML=h;

    /* ---------- behaviour ---------- */
    const setMsg=(el,t)=>{if(el)el.textContent=t};
    const txt=v=>typeof v==="string"?v:"";
    const tick=(n,on)=>{const li=q("[data-ta-c"+n+"]");if(li)li.classList.toggle("ok",!!on)};
    const scoredAll=()=>s.matrix.opts.every((_,o)=>CRIT.every(([k])=>typeof st.dm.sc[o+"."+k]==="number"));
    const flags=()=>[!!st.bq.stance&&txt(st.bq.why).trim().length>=8,s.words.every((_,i)=>st.lock[i]===true),!!st.cx.shown&&RUBRIC.every(([k])=>typeof st.cx.r[k]==="number"),
      st.la.seen.length>=s.audit.cracks.length&&txt(st.la.fix).trim().length>=8,!!st.dm.shown,st.pf.days.includes(1)];
    function refresh(){
      const f=flags();f.forEach((v,i)=>tick(i+1,v));
      const all=f.every(Boolean);const owned=store.get(G.owned,{});
      if(all&&!owned[key]){owned[key]=1;store.set(G.owned,owned)}
      q("[data-ta-closed]").hidden=!all;q("[data-ta-recheck]").hidden=!all;
      q("[data-ta-s1]").textContent=String(Object.keys(store.get(G.owned,{})).length);
      const S=sprints(),wk=weekDays().map(dstr);q("[data-ta-s2]").textContent=String(wk.reduce((n,d)=>n+(typeof S.days[d]==="number"?S.days[d]:0),0));
      const R=store.get(G.reset,{});q("[data-ta-s3]").textContent=String(typeof R.n==="number"?R.n:0);
    }
    /* big question */
    const drawBQ=()=>{qa("[data-ta-stance]").forEach(bt=>{const on=bt.dataset.taStance===st.bq.stance;bt.classList.toggle("on",on);bt.setAttribute("aria-pressed",on?"true":"false")});
      qa("[data-ta-after]").forEach(bt=>{const on=bt.dataset.taAfter===st.bq.after;bt.classList.toggle("on",on);bt.setAttribute("aria-pressed",on?"true":"false")});
      const ok=flags()[0];setMsg(q("[data-ta-bqfb]"),ok?"Position logged. Now test it against the text.":st.bq.stance?"Add your reason. A position without a reason is just a mood.":"");
      if(st.bq.after){const same=st.bq.after===st.bq.stance;setMsg(q("[data-ta-afterfb]"),same?"Same position, now with evidence behind it.":"You changed your mind after looking at the evidence. That takes real strength.")}};
    qa("[data-ta-stance]").forEach(bt=>bt.addEventListener("click",()=>{st.bq.stance=bt.dataset.taStance;save();drawBQ();refresh()}));
    qa("[data-ta-after]").forEach(bt=>bt.addEventListener("click",()=>{st.bq.after=bt.dataset.taAfter;save();drawBQ()}));
    const why=q("[data-ta-why]");why.value=txt(st.bq.why);why.addEventListener("input",()=>{st.bq.why=why.value.slice(0,500);save();drawBQ();refresh()});
    /* concept lock: correct meaning index = word index */
    const drawLock=()=>{s.words.forEach((_,i)=>{const box=q('[data-ta-lock="'+i+'"]'),ok=st.lock[i]===true,sel=box.querySelector("select");box.classList.toggle("ok",ok);sel.disabled=ok;if(ok)sel.value=String(i);box.querySelector("[data-ta-try]").disabled=ok;box.querySelector("[data-ta-lk]").textContent=ok?"🔒":""});
      const n=s.words.filter((_,i)=>st.lock[i]===true).length;if(n===s.words.length)setMsg(q("[data-ta-lockfb]"),"All "+n+" concepts locked.")};
    qa("[data-ta-try]").forEach(bt=>bt.addEventListener("click",()=>{const i=+bt.dataset.taTry,v=q('[data-ta-sel="'+i+'"]').value;
      if(v===""){setMsg(q("[data-ta-lockfb]"),"Choose a meaning first.");return}
      if(+v===i||s.words[+v].means===s.words[i].means){st.lock[i]=true;save();setMsg(q("[data-ta-lockfb]"),"Locked: "+s.words[i].sa+".")}else setMsg(q("[data-ta-lockfb]"),"Not that one. Check the word-for-word list on Vedabase and try again.");
      drawLock();refresh()}));
    /* cross-examination */
    const reb=q("[data-ta-reb]"),rv=q("[data-ta-reveal]");reb.value=txt(st.cx.reb);
    const drawCX=()=>{const long=reb.value.trim().length>=20;rv.disabled=!!st.cx.shown||!long;q("[data-ta-ans]").hidden=!st.cx.shown;
      if(!st.cx.shown)setMsg(q("[data-ta-cxfb]"),long?"":"Write at least a full sentence to unlock the reveal.");
      qa("[data-ta-rub]").forEach(bt=>{const on=st.cx.r[bt.dataset.taRub]===+bt.dataset.n;bt.classList.toggle("on",on);bt.setAttribute("aria-pressed",on?"true":"false")});
      if(st.cx.shown){const k=RUBRIC.filter(([k])=>typeof st.cx.r[k]==="number");setMsg(q("[data-ta-cxfb]"),k.length===RUBRIC.length?"Scored. Total "+RUBRIC.reduce((n,[k])=>n+st.cx.r[k],0)+" of 9. Next time, aim one notch higher on your lowest line.":"Now score your rebuttal on all three lines.")}};
    reb.addEventListener("input",()=>{st.cx.reb=reb.value.slice(0,800);save();drawCX()});
    rv.addEventListener("click",()=>{if(reb.value.trim().length<20)return;st.cx.shown=true;save();drawCX();refresh()});
    qa("[data-ta-rub]").forEach(bt=>bt.addEventListener("click",()=>{if(!st.cx.shown)return;st.cx.r[bt.dataset.taRub]=+bt.dataset.n;save();drawCX();refresh()}));
    /* life audit */
    const fix=q("[data-ta-fix]");fix.value=txt(st.la.fix);
    const drawLA=()=>{s.audit.cracks.forEach((_,i)=>{const on=st.la.seen.includes(i),box=q('[data-ta-crack="'+i+'"]');box.classList.toggle("open",on);box.querySelector("[data-ta-v]").hidden=!on;box.querySelector("[data-ta-open]").setAttribute("aria-expanded",on?"true":"false")});
      const n=st.la.seen.length,ok=flags()[3];setMsg(q("[data-ta-lafb]"),ok?"Stress test complete. You found the failure points and wrote a fix.":n<s.audit.cracks.length?n+" of "+s.audit.cracks.length+" cracks opened.":"All cracks found. Now write one fix.")};
    qa("[data-ta-open]").forEach(bt=>bt.addEventListener("click",()=>{const i=+bt.dataset.taOpen;if(!st.la.seen.includes(i))st.la.seen.push(i);save();drawLA();refresh()}));
    fix.addEventListener("input",()=>{st.la.fix=fix.value.slice(0,400);save();drawLA();refresh()});
    /* decision matrix: option 0 is the one the verse supports */
    const drawDM=()=>{s.matrix.opts.forEach((_,o)=>{let t=0,full=true;CRIT.forEach(([k])=>{const v=st.dm.sc[o+"."+k];const sel=q('[data-ta-sc="'+o+"."+k+'"]');sel.value=typeof v==="number"?String(v):"";if(typeof v==="number")t+=v;else full=false});
        q('[data-ta-tot="'+o+'"]').textContent=full?String(t):"–";q('[data-ta-row="'+o+'"]').classList.toggle("best",!!st.dm.shown&&o===0)});
      q("[data-ta-verdict]").disabled=!!st.dm.shown||!scoredAll();q("[data-ta-read]").hidden=!st.dm.shown;
      if(st.dm.shown){const tot=o=>CRIT.reduce((n,[k])=>n+st.dm.sc[o+"."+k],0);const top=Math.max(...s.matrix.opts.map((_,o)=>tot(o)));
        setMsg(q("[data-ta-dmfb]"),tot(0)===top?"Your scoring already points where the verse points.":"Your top score and the verse’s choice differ. Look at which line pulled the other option ahead.")}
      else setMsg(q("[data-ta-dmfb]"),scoredAll()?"All scored. Reveal the verse’s reading.":"")};
    qa("[data-ta-sc]").forEach(sel=>sel.addEventListener("change",()=>{const v=sel.value;if(v==="")delete st.dm.sc[sel.dataset.taSc];else st.dm.sc[sel.dataset.taSc]=+v;save();drawDM()}));
    q("[data-ta-verdict]").addEventListener("click",()=>{if(!scoredAll())return;st.dm.shown=true;save();drawDM();refresh()});
    /* sprint timer (global weekly count) */
    function sprints(){const v=store.get(G.sprint,{});if(!v.days||typeof v.days!=="object"||Array.isArray(v.days))v.days={};return v}
    let mins=MINS.includes(st.pf.min)?st.pf.min:25,left=mins*60,timer=null;
    const fmt=n=>pad(Math.floor(n/60))+":"+pad(n%60);
    const drawSprint=()=>{q("[data-ta-clock]").textContent=fmt(left);qa("[data-ta-min]").forEach(bt=>{const on=+bt.dataset.taMin===mins;bt.classList.toggle("on",on);bt.setAttribute("aria-pressed",on?"true":"false")});
      const S=sprints();q(".ta-week").innerHTML=weekDays().map((d,i)=>{const n=S.days[dstr(d)];const k=typeof n==="number"?n:0;return '<span class="'+(k?"on":"")+'" role="img" aria-label="'+DAYN[i]+': '+k+' sprint'+(k===1?"":"s")+'">'+DAYN[i]+(k?'<small>×'+k+'</small>':"")+'</span>'}).join("")};
    const logSprint=msg=>{const S=sprints(),t=dstr(new Date());S.days[t]=(typeof S.days[t]==="number"?S.days[t]:0)+1;
      const keep=new Set(weekDays().map(dstr).concat(Object.keys(S.days).sort().slice(-60)));Object.keys(S.days).forEach(k=>{if(!keep.has(k))delete S.days[k]});store.set(G.sprint,S);setMsg(q("[data-ta-spfb]"),msg);drawSprint();refresh()};
    const stop=()=>{if(timer){clearInterval(timer);timer=null}};
    qa("[data-ta-min]").forEach(bt=>bt.addEventListener("click",()=>{if(timer)return;mins=+bt.dataset.taMin;left=mins*60;st.pf.min=mins;save();drawSprint()}));
    q("[data-ta-start]").addEventListener("click",()=>{if(timer)return;if(left<=0)left=mins*60;setMsg(q("[data-ta-spfb]"),"Sprint running. One task only.");
      timer=setInterval(()=>{if(!root.isConnected){stop();return}left--;if(left<=0){stop();left=0;drawSprint();logSprint("Sprint complete and logged. Take your break.");return}q("[data-ta-clock]").textContent=fmt(left)},1000)});
    q("[data-ta-pause]").addEventListener("click",()=>{if(!timer)return;stop();setMsg(q("[data-ta-spfb]"),"Paused at "+fmt(left)+".")});
    q("[data-ta-reset]").addEventListener("click",()=>{stop();left=mins*60;setMsg(q("[data-ta-spfb]"),"");drawSprint()});
    q("[data-ta-log]").addEventListener("click",()=>{stop();left=mins*60;logSprint("Sprint logged. Take your break.")});
    const task=q("[data-ta-task]");task.value=txt(st.pf.task);task.addEventListener("input",()=>{st.pf.task=task.value.slice(0,120);save()});
    /* reset anchor */
    qa("[data-ta-st]").forEach(bt=>bt.addEventListener("click",()=>{const p=bt.parentNode.querySelector("p");p.hidden=!p.hidden;bt.setAttribute("aria-expanded",p.hidden?"false":"true")}));
    q("[data-ta-used]").addEventListener("click",()=>{const R=store.get(G.reset,{});R.n=(typeof R.n==="number"?R.n:0)+1;store.set(G.reset,R);setMsg(q("[data-ta-rsfb]"),"Reset logged. That is self-mastery in real time.");refresh()});
    /* proof protocol */
    const ev=q("[data-ta-ev]");ev.value=txt(st.pf.ev);
    const drawPF=()=>{qa("[data-ta-day]").forEach(cb=>{cb.checked=st.pf.days.includes(+cb.dataset.taDay)});
      qa("[data-ta-vd]").forEach(bt=>{const on=bt.dataset.taVd===st.pf.vd;bt.classList.toggle("on",on);bt.setAttribute("aria-pressed",on?"true":"false")})};
    qa("[data-ta-day]").forEach(cb=>cb.addEventListener("change",()=>{const n=+cb.dataset.taDay;
      if(cb.checked&&n>1&&!st.pf.days.includes(n-1)){cb.checked=false;setMsg(q("[data-ta-pffb]"),"Do the days in order. Day "+(n-1)+" comes first.");return}
      if(cb.checked){if(!st.pf.days.includes(n))st.pf.days.push(n)}else st.pf.days=st.pf.days.filter(x=>x<n);
      st.pf.days.sort();save();setMsg(q("[data-ta-pffb]"),st.pf.days.length===3?"Three days done. Write your evidence and call the verdict.":st.pf.days.length?"Day "+st.pf.days.length+" logged. Keep going.":"");drawPF();refresh()}));
    ev.addEventListener("input",()=>{st.pf.ev=ev.value.slice(0,600);save()});
    qa("[data-ta-vd]").forEach(bt=>bt.addEventListener("click",()=>{if(!st.pf.days.length){setMsg(q("[data-ta-pffb]"),"Run at least Day 1 before you call a verdict.");return}st.pf.vd=bt.dataset.taVd;save();drawPF()}));
    /* nav */
    qa("[data-ta-jump]").forEach(bt=>bt.addEventListener("click",()=>{const t=q("#ta-"+bt.dataset.taJump);if(t&&t.scrollIntoView)t.scrollIntoView({behavior:"smooth",block:"start"})}));
    qa("[data-ta-go]").forEach(bt=>bt.onclick=()=>{stop();const gp=bt.dataset.taGo.split("/");if(typeof setVerse==="function")setVerse(gp[0],gp.slice(1),true);else location.hash=gp.join("-")});
    drawBQ();drawLock();drawCX();drawLA();drawDM();drawSprint();drawPF();refresh();
  }
  function bind(root){
    if(!root)return;const key=root.dataset.taKey;
    load(key).then(s=>{if(root.isConnected)render(root,Object.assign({key},s))}).catch(()=>{if(root.isConnected)root.innerHTML='<p class="ta-load" role="status">This lesson could not load. Check your connection and refresh the page.</p>'});
  }
  return {define,bind,html,chip,match,DONE,load};
})();
