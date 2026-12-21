/* Young Seekers (NEP-C, ages 11–14) · Bhagavad-gītā lessons · R-I-O engine
   Relatability (Real Talk, Decode the Verse, Receipts, Signal Check)
   Identity Inquiry (Dilemma Decoder, Clout Audit)
   Ownership (Ecosystem Map, Vibe Shift 7-day sound swap, Own It action, takeaway card).
   Lessons live in seekers/bg/CC/V.js and call PIE_SEEKERS.define(key, spec).
   Everything is saved only in this browser. No accounts, no likes, no scores against others. */
window.PIE_SEEKERS=(function(){
  "use strict";
  const PERSONA="nep-c",VER="81",BASE=(document.currentScript&&document.currentScript.src)?document.currentScript.src.replace(/ys-engine\.js.*$/,""):"seekers/";
  const DONE={
    "bg/1/1":"Whose Side Are You On?",
    "bg/1/2":"The Mask Slips",
    "bg/1/3":"The Teacher Who Held Nothing Back",
    "bg/1/4":"The Comparison Trap",
    "bg/1/5":"Strength With a Purpose",
    "bg/1/6":"Young and Counted",
    "bg/1/7":"Take Note",
    "bg/1/8":"Family on Both Sides",
    "bg/1/9":"Who’s in Your Corner?",
    "bg/1/10":"The Overconfidence Glitch",
    "bg/1/11":"Everyone at Their Post",
    "bg/1/12":"The Lion Roar Message",
    "bg/1/13":"When the Noise Hits",
    "bg/1/14":"Who’s in Your Chariot?",
    "bg/1/15":"Your Name, Your Story",
    "bg/1/16-18":"Truth, Told Tactfully",
    "bg/1/19":"Unshaken",
    "bg/1/20":"The Flag You Fly",
    "bg/1/21-22":"The Lord Who Takes Orders",
    "bg/1/23":"Birds of a Feather",
    "bg/1/24":"Awake to What Matters",
    "bg/1/25":"Known Inside Out",
    "bg/1/26":"Faces You Know",
    "bg/1/27":"Big Heart, Heavy Moment",
    "bg/1/28":"Soft, Not Weak",
    "bg/1/29":"Two Kinds of Shivers",
    "bg/1/30":"When the Mind Spins",
    "bg/1/31":"What Will Really Make You Happy?",
    "bg/1/32-35":"Who Are You Doing It For?",
    "bg/1/36":"Gentle Is Not Weak",
    "bg/1/37-38":"The Greed Filter",
    "bg/1/39":"Keeping the Lamp Lit",
    "bg/1/40":"Protected Homes",
    "bg/1/41":"One Offering, Many Blessed",
    "bg/1/42":"Who Are You Following?",
    "bg/1/43":"How Do You Know?",
    "bg/1/44":"The Pause Button",
    "bg/1/45":"Play Fair",
    "bg/1/46":"Chapter 1 Recap: Ready to Listen",
    "bg/2/1":"Rescue the Person, Not the Coat",
    "bg/2/2":"The One Who Has It All",
    "bg/2/3":"Uttiṣṭha: Get Back Up",
    "bg/2/4":"Respect, Even When You Disagree",
    "bg/2/5":"Gains That Feel Wrong",
    "bg/2/6":"Stuck Between Two Choices",
    "bg/2/7":"“Please Teach Me”",
    "bg/2/8":"What Money Can’t Fix",
    "bg/2/9":"The Pause Before the Answer",
    "bg/2/10":"The Smile",
    "bg/2/11":"You’re Not Your Body",
    "bg/2/12":"Always You",
    "bg/2/13":"Same You, New Version",
    "bg/2/14":"Seasons of the Heart",
    "bg/2/15":"Steady Either Way",
    "bg/2/16":"What Lasts, What Doesn’t",
    "bg/2/17":"The Spark That Fills You",
    "bg/2/18":"The Light in the Lantern",
    "bg/2/19":"Never Harm",
    "bg/2/20":"No Birthday for the Soul",
    "bg/2/21":"Right Tool, Right Use",
    "bg/2/22":"New Clothes, Same You",
    "bg/2/23":"Untouchable",
    "bg/2/24":"Souls Everywhere",
    "bg/2/25":"Invisible but Real",
    "bg/2/26":"Kṛṣṇa Answers Every “What If”",
    "bg/2/27":"Accept and Act",
    "bg/2/28":"Built Up, Packed Away",
    "bg/2/29":"Mind-Blown by the Soul",
    "bg/2/30":"Every Body Has Someone Inside",
    "bg/2/31":"Your Duty, No Wobbling",
    "bg/2/32":"A Lucky Chance to Help",
    "bg/2/33":"Earned, Not Posted",
    "bg/2/34":"Courage With a Friend",
    "bg/2/35":"Kindness or Fear?",
    "bg/2/36":"Words That Shouldn’t Be Said",
    "bg/2/37":"Win or Learn",
    "bg/2/38":"Do It for Kṛṣṇa",
    "bg/2/39":"Untying the Knots",
    "bg/2/40":"Nothing Is Wasted",
    "bg/2/41":"Water the Root",
    "bg/2/42-43":"Pretty Isn’t Always Good",
    "bg/2/44":"Can’t Focus? Here’s Why",
    "bg/2/45":"Beyond Getting and Keeping",
    "bg/2/46":"The Lake, Not the Well",
    "bg/2/47":"Your Part, His Results",
    "bg/2/48":"Balanced",
    "bg/2/49":"Don’t Be a Miser",
    "bg/2/50":"The Art of All Work",
    "bg/2/51":"The Boat of the Lotus Feet",
    "bg/2/52":"Out of the Forest",
    "bg/2/53":"Your Compass",
    "bg/2/54":"How Does a Steady Person Talk?",
    "bg/2/55":"Full Inside",
    "bg/2/56":"Sun or Storm",
    "bg/2/57":"Steady on the Seesaw",
    "bg/2/58":"Tortoise Mode",
    "bg/2/59":"The Higher Taste",
    "bg/2/60":"When the Pull Is Strong",
    "bg/2/61":"Every Sense for Kṛṣṇa",
    "bg/2/62":"The Wanting Chain",
    "bg/2/63":"Anger Fog",
    "bg/2/64":"What Would Kṛṣṇa Like?",
    "bg/2/65":"Happy Heart, Clear Head",
    "bg/2/66":"The Peace Formula",
    "bg/2/67":"One Wind Can Turn the Boat",
    "bg/2/68":"A Sādhaka With Strong Helpers",
    "bg/2/69":"Awake When Others Sleep",
    "bg/2/70":"Calm as the Ocean",
    "bg/2/71":"Change the Want",
    "bg/2/72":"Chapter 2 Recap: Live in His Kingdom Now",
    "bg/3/1":"Is Spiritual Life an Excuse to Do Nothing?",
    "bg/3/2":"One Clear Answer",
    "bg/3/3":"Learn and Love",
    "bg/3/4":"You Grow by Doing",
    "bg/3/5":"Never Still",
    "bg/3/6":"Fake Calm",
    "bg/3/7":"The Sincere Sweeper",
    "bg/3/8":"Show Up for Your Duties",
    "bg/3/9":"Work as a Gift",
    "bg/3/10":"The Kīrtana Gift",
    "bg/3/11":"The Helping Circle",
    "bg/3/12":"Give Back",
    "bg/3/13":"Kṛṣṇa’s Plate First",
    "bg/3/14":"The Wheel of Rain and Grain",
    "bg/3/15":"From the Lord’s Breath",
    "bg/3/16":"Don’t Waste This Life",
    "bg/3/17":"Full From Within",
    "bg/3/18":"Under Kṛṣṇa’s Shelter",
    "bg/3/19":"Acting for the Supreme",
    "bg/3/20":"Someone Is Watching You",
    "bg/3/21":"Influence",
    "bg/3/22":"He Has Everything, Yet He Helps",
    "bg/3/23":"Wide Awake and Careful",
    "bg/3/24":"Follow, Don’t Copy",
    "bg/3/25":"Same Outside, Different Inside",
    "bg/3/26":"Invite, Don’t Lecture",
    "bg/3/27":"“I Did It All Myself”?",
    "bg/3/28":"Knowing Who You Are",
    "bg/3/29":"Quiet Practice, Kind Sharing",
    "bg/3/30":"Nothing Is Mine",
    "bg/3/31":"Faith Over Perfect",
    "bg/3/32":"Envy Blocks the Path",
    "bg/3/33":"Your Nature, Turned to Kṛṣṇa",
    "bg/3/34":"Likes and Dislikes Aren’t the Boss",
    "bg/3/35":"Your Part in the Band",
    "bg/3/36":"Why Do I Do Things I Don’t Want To?",
    "bg/3/37":"Sweet Milk, Sour Milk",
    "bg/3/38":"Polish the Mirror",
    "bg/3/39":"The Fire That’s Never Full",
    "bg/3/40":"Where Selfish Wanting Hides",
    "bg/3/41":"Start Early",
    "bg/3/42":"The Ladder Inside",
    "bg/3/43":"Chapter 3 Recap: Strong in Kṛṣṇa",
    "bg/4/1":"The Original Source",
    "bg/4/2":"Fix the Broken Chain",
    "bg/4/3":"Trusted With a Secret",
    "bg/4/4":"Asking for Everyone",
    "bg/4/5":"He Remembers Everything",
    "bg/4/6":"Like the Sun",
    "bg/4/7":"When Goodness Fades",
    "bg/4/8":"He Comes for His Devotees",
    "bg/4/9":"Beyond the Story",
    "bg/4/10":"Step by Step to Love",
    "bg/4/11":"He Loves You Back",
    "bg/4/12":"Quick Bubbles or Forever Treasure?",
    "bg/4/13":"Every Part Matters",
    "bg/4/14":"Rain on Every Seed",
    "bg/4/15":"In Their Footsteps",
    "bg/4/16":"Even the Smart Get Confused",
    "bg/4/17":"Three Kinds of Doing",
    "bg/4/18":"Busy Yet Free",
    "bg/4/19":"The Knowledge Fire",
    "bg/4/20":"Do Your Best, Then Let Go",
    "bg/4/21":"Like a Hand of the Body",
    "bg/4/22":"Steady in Win or Lose",
    "bg/4/23":"Melting Into Transcendence",
    "bg/4/24":"Everything Touched by Kṛṣṇa",
    "bg/4/25":"Straight to the Source",
    "bg/4/26":"What Goes in Your Ears",
    "bg/4/27":"Turning Inward",
    "bg/4/28":"Many Ways of Giving",
    "bg/4/29":"Give the Horses a Job",
    "bg/4/30":"The Leftover Nectar",
    "bg/4/31":"A Garden Needs Water",
    "bg/4/32":"Different Gifts, Same Goal",
    "bg/4/33":"Knowing Why Makes It Shine",
    "bg/4/34":"Bow, Ask, Serve",
    "bg/4/35":"Everyone Is Kṛṣṇa’s",
    "bg/4/36":"The Boat of Knowledge",
    "bg/4/37":"Knowledge Burns It Clean",
    "bg/4/38":"Ripening in Time",
    "bg/4/39":"Faith That Finds Peace",
    "bg/4/40":"Stuck at Maybe",
    "bg/4/41":"Cut the Doubt-Strings",
    "bg/4/42":"Chapter 4 Recap: Stand Up Tall",
    "bg/5/1":"Quit or Commit?",
    "bg/5/2":"Use It for Kṛṣṇa",
    "bg/5/3":"Always Renounced",
    "bg/5/4":"Root and Water",
    "bg/5/5":"Two Doors, One Temple",
    "bg/5/6":"Busy Hands, Happy Heart",
    "bg/5/7":"Dear to Everyone",
    "bg/5/8-9":"Your Senses, Kṛṣṇa’s Helpers",
    "bg/5/10":"Like a Lotus Leaf",
    "bg/5/11":"All of You for Kṛṣṇa",
    "bg/5/12":"Peace in the Offering",
    "bg/5/13":"The City With Nine Gates",
    "bg/5/14":"Not the Controller",
    "bg/5/15":"Clouds Over the Sun",
    "bg/5/16":"The Sun Comes Up Inside",
    "bg/5/17":"Every Arrow to Kṛṣṇa",
    "bg/5/18":"Equal Vision",
    "bg/5/19":"Balanced Heart",
    "bg/5/20":"Steady Like a Tree Trunk",
    "bg/5/21":"The Happiness Well Inside",
    "bg/5/22":"The Ice Cream That Melts",
    "bg/5/23":"Riding the Wave",
    "bg/5/24":"The Lamp Within",
    "bg/5/25":"The Best Help",
    "bg/5/26":"Thinking of Them From Far",
    "bg/5/27-28":"Free From Fear, Anger and Grabbing",
    "bg/5/29":"Chapter 5 Recap: The Peace Formula",
    "bg/6/1":"The Real Yogī Shows Up",
    "bg/6/2":"Two Names, One Treasure",
    "bg/6/3":"The Yoga Ladder",
    "bg/6/4":"Already Full",
    "bg/6/5":"Friend or Enemy?",
    "bg/6/6":"Win Your Mind",
    "bg/6/7":"Steady in Sun and Rain",
    "bg/6/8":"From Map to Journey",
    "bg/6/9":"The Fair Referee",
    "bg/6/10":"Your Quiet Kṛṣṇa Space",
    "bg/6/11-12":"The Right Seat",
    "bg/6/13-14":"Unafraid",
    "bg/6/15":"Where Yoga Leads",
    "bg/6/16":"Not Too Much, Not Too Little",
    "bg/6/17":"A Balanced Day",
    "bg/6/18":"King Ambarīṣa’s Job Board",
    "bg/6/19":"Lamp Without Wind",
    "bg/6/20-23":"The Treasure No One Can Steal",
    "bg/6/24":"The Sparrow and the Ocean",
    "bg/6/25":"One Step at a Time",
    "bg/6/26":"Reel In the Kite",
    "bg/6/27":"The Calm Lake",
    "bg/6/28":"Staying in Touch",
    "bg/6/29":"Kṛṣṇa in Every Heart",
    "bg/6/30":"Never Lost",
    "bg/6/31":"One Sun, Many Reflections",
    "bg/6/32":"In Their Shoes",
    "bg/6/33":"“That Sounds Impossible”",
    "bg/6/34":"Harder Than the Wind",
    "bg/6/35":"Practice and Letting Go",
    "bg/6/36":"Fire and Water",
    "bg/6/37":"What If I Wander Off?",
    "bg/6/38":"The Little Cloud’s Worry",
    "bg/6/39":"The Doubt Cutter",
    "bg/6/40":"Nothing Good Is Ever Lost",
    "bg/6/41":"A Fresh Start",
    "bg/6/42":"A Wise Family",
    "bg/6/43":"Kṛṣṇa Saves Your Page",
    "bg/6/44":"The Magnet",
    "bg/6/45":"The Long Journey Reaches Home",
    "bg/6/46":"Be a Yogī",
    "bg/6/47":"Chapter 6 Recap: The Top of the Mountain",
    "bg/7/1":"Know Him in Full",
    "bg/7/2":"The Master Key",
    "bg/7/3":"The Rarest Find",
    "bg/7/4":"Eight Ingredients",
    "bg/7/5":"The Driver, Not the Car",
    "bg/7/6":"Why Things Grow",
    "bg/7/7":"Pearls on a Thread",
    "bg/7/8":"Taste of Water",
    "bg/7/9":"The Fragrance of Earth",
    "bg/7/10":"The Seed of Everything",
    "bg/7/11":"Strength That Shields",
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
    "bg/7/22":"One Sender",
    "bg/7/23":"Feed the Stomach",
    "bg/7/24":"His Form Is Forever",
    "bg/7/25":"The Curtain Lifts for Love",
    "bg/7/26":"He Knows Past, Present and Future",
    "bg/7/27":"Off the Seesaw",
    "bg/7/28":"A Steady Promise",
    "bg/7/29":"The Soul Never Gets Old",
    "bg/7/30":"Chapter 7 Recap: Knowing Kṛṣṇa Always",
    "bg/8/1":"Seven Big Questions",
    "bg/8/2":"The Swan and the Stem",
    "bg/8/3":"The Real You",
    "bg/8/4":"The Cosmic Map",
    "bg/8/5":"Practice Makes It Natural",
    "bg/8/6":"Your Mind’s Playlist",
    "bg/8/7":"Both Hands Busy",
    "bg/8/8":"Caterpillar Becomes Butterfly",
    "bg/8/9":"Kṛṣṇa’s Profile",
    "bg/8/10":"Steady as a Mountain",
    "bg/8/11":"Training Ground",
    "bg/8/12":"Gatekeeper of the Senses",
    "bg/8/13":"The Sound That Is Kṛṣṇa",
    "bg/8/14":"Easy to Reach",
    "bg/8/15":"The Forever Home",
    "bg/8/16":"The Elevator That Always Comes Back",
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
    "bg/8/27":"Never Lost",
    "bg/8/28":"One Step Does It All: Chapter 8 Recap",
    "bg/9/1":"The Top-Secret File",
    "bg/9/2":"The King of All Subjects",
    "bg/9/3":"Water the Root",
    "bg/9/4":"Like Sunshine",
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
    "bg/9/21":"Points Run Out",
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
    "bg/9/34":"Think, Love, Bow, Worship: Chapter 9 Recap",
    "bg/10/1":"Six Superpowers, Fully Loaded",
    "bg/10/2":"Older Than the Oldest Sage",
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
    "bg/10/29":"The Endless Serpent and the Fair Rule-Keeper",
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
    "bg/10/42":"One Part Holds Everything: Chapter 10 Recap",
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
    "bg/11/55":"Work for Kṛṣṇa, Be Kind to All: Chapter 11 Recap",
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
    "bg/12/20":"Very, Very Dear: Chapter 12 Recap",
    "bg/13/1-2":"The Gamer and the Avatar",
    "bg/13/3":"Two Knowers in Every Body",
    "bg/13/4":"Six Questions",
    "bg/13/5":"Many Witnesses Agree",
    "bg/13/6-7":"What the Suit Is Made Of",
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
    "bg/13/22":"Swapping Spacesuits",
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
    "bg/13/35":"Eyes of Knowledge: Chapter 13 Recap",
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
    "bg/14/27":"The Source of Happiness: Chapter 14 Recap",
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
    "bg/15/14":"The Fire in Your Tummy",
    "bg/15/15":"The Helper in Your Heart",
    "bg/15/16":"Changing Here, Never-Changing There",
    "bg/15/17":"The One Who Holds Everyone",
    "bg/15/18":"Puruṣottama, the Very Best",
    "bg/15/19":"Know Him, Love Him",
    "bg/15/20":"The Most Secret Treasure: Chapter 15 Recap",
    "bg/16/1-3":"Twenty-Six Superpowers",
    "bg/16/4":"Six Glitches",
    "bg/16/5":"“Don’t Worry, Arjuna!”",
    "bg/16/6":"Two Kinds of Players",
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
    "bg/16/24":"Kṛṣṇa’s Book Is My Guide: Chapter 16 Recap",
    "bg/17/1":"Arjuna’s Big Question",
    "bg/17/2":"Three Shades of Faith",
    "bg/17/3":"Made of Trust",
    "bg/17/4":"Where My Love Goes",
    "bg/17/5-6":"A Borrowed Violin",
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
    "bg/17/28":"Faith Is the Glue: Chapter 17 Recap",
    "bg/18/1":"The Season Finale",
    "bg/18/2":"Unplug and Hand Over",
    "bg/18/3":"The Debate Club",
    "bg/18/4":"The Final Whistle",
    "bg/18/5":"The Heart Wash",
    "bg/18/6":"The Lighthouse Keeper",
    "bg/18/7":"Don’t Drop the Baton",
    "bg/18/8":"The Climbing Wall",
    "bg/18/9":"The Volunteer Badge",
    "bg/18/10":"Onions and Sweets",
    "bg/18/11":"The Orchard Keeper",
    "bg/18/12":"No Receipts",
    "bg/18/13":"Behind the Scenes",
    "bg/18/14":"The Film Crew",
    "bg/18/15":"Three Channels",
    "bg/18/16":"Roll the Credits",
    "bg/18/17":"The Kite and the String",
    "bg/18/18":"The Science Experiment",
    "bg/18/19":"Three Radio Stations",
    "bg/18/20":"One Current, Many Bulbs",
    "bg/18/21":"Covers and Stories",
    "bg/18/22":"One Puzzle Piece",
    "bg/18/23":"The Steady Clock",
    "bg/18/24":"Revving the Engine",
    "bg/18/25":"The Pause Button",
    "bg/18/26":"The Marathon Runner",
    "bg/18/27":"The Rollercoaster Heart",
    "bg/18/28":"Tomorrow’s Mountain",
    "bg/18/29":"The Navigator and the Anchor",
    "bg/18/30":"The Labelled Map",
    "bg/18/31":"The Blurry Signpost",
    "bg/18/32":"Mirror Writing",
    "bg/18/33":"Deep Roots",
    "bg/18/34":"The Prize Magnet",
    "bg/18/35":"The Stuck Song",
    "bg/18/36":"Flavourless Gum",
    "bg/18/37":"Scales Before Songs",
    "bg/18/38":"The Dizzy Ride",
    "bg/18/39":"The Couch Magnet",
    "bg/18/40":"Waves on Every Shore",
    "bg/18/41":"One Team, Many Positions",
    "bg/18/42":"The Teacher’s Toolkit",
    "bg/18/43":"The Protector’s Shield",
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
    "bg/18/72":"The Thumbs-Up Check",
    "bg/18/73":"Found the Lost Key",
    "bg/18/74":"A Sky Full of Stars",
    "bg/18/75":"The Live Broadcast",
    "bg/18/76":"The Song That Gets Sweeter",
    "bg/18/77":"The Kaleidoscope",
    "bg/18/78":"Wherever Kṛṣṇa Is: Chapter 18 Recap",
    "sb/1/1/1":"Who’s Behind It All?",
    "sb/1/1/2":"Real or Fake?",
    "sb/1/1/3":"Thirsty for Flavour",
    "sb/1/1/4":"Start at the Root",
    "sb/1/1/5":"Ask, Don’t Attack",
    "sb/1/1/6":"Hear It, Then Share It",
    "sb/1/1/7":"The Author Explains",
    "sb/1/1/8":"Why Mentors Open Up",
    "sb/1/1/9":"Keep It Simple, Keep It for All",
    "sb/1/1/10":"Diagnosis of an Age",
    "sb/1/1/11":"Signal Over Noise",
    "sb/1/1/12":"Who Has Your Back?",
    "sb/1/1/13":"Who You Hear It From",
    "sb/1/1/14":"The Way Out of the Knot",
    "sb/1/1/15":"Contact Changes You",
    "sb/1/1/16":"Why Is Everyone Fighting?",
    "sb/1/1/17":"More Real Than the Screen",
    "sb/1/1/18":"The One Who Is Truly Free",
    "sb/1/1/19":"Why Doesn’t It Get Old?",
    "sb/1/1/20":"Not Made by Popular Vote",
    "sb/1/1/21":"Time Well Spent",
    "sb/1/1/22":"Who’s Steering Your Ship?",
    "sb/1/1/23":"Where Does Dharma Go?",
    "sb/3/3/1":"Showing Up for Your Parents","sb/3/3/2":"Learning That Says Thank You","sb/3/3/3":"Speak Up, Be Heard","sb/3/3/4":"Pride Breaks, Grace Wins","sb/3/3/5":"Anger Makes You Blind","sb/3/3/6":"Your Circle Shapes You","sb/3/3/7":"The One Who Shows Up","sb/3/3/8":"Fully Present","sb/3/3/9":"What You Inherit, What You Choose","sb/3/3/10":"Share the Spotlight","sb/3/3/11":"The Protector and His Team","sb/3/3/12":"How Quarrels Grow","sb/3/3/13":"Who’s in Your Ear?","sb/3/3/14":"What Makes Life Heavy?","sb/3/3/15":"Clear Head, Calm Heart","sb/3/3/16":"Show the Way","sb/3/3/17":"You Are Not Your Body","sb/3/3/18":"Team Brothers","sb/3/3/19":"Enjoy Without Getting Stuck","sb/3/3/20":"Words Like Nectar","sb/3/3/21":"Make Time for Your People","sb/3/3/22":"Growing Up, Letting Go","sb/3/3/23":"Who’s Really in Control?","sb/3/3/24":"It Was Only a Joke?","sb/3/3/25":"You Don’t See the Whole Story","sb/3/3/26":"Who Do You Owe?","sb/3/3/27":"Who Looks After the Helpers?","sb/3/3/28":"Food With Gratitude"
  };
  const defs={},loading={};
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const pad=n=>String(n).padStart(2,"0");
  const label=key=>{const p=key.split("/");if(p[0]==="sb")return "SB "+p.slice(1).map(pad).join(".");const [,c,v]=p;return "BG "+pad(c)+"."+v.split("-").map(pad).join("–")};
  const file=key=>{const p=key.split("/");if(p[0]==="sb")return BASE+"sb/"+pad(p[1])+"/"+pad(p[2])+"/"+p[3]+".js?v="+VER;const [,c,v]=p;return BASE+"bg/"+pad(c)+"/"+v+".js?v="+VER};
  const order=Object.keys(DONE);
  const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k)||"null");return v==null||typeof v!=="object"||Array.isArray(v)!==Array.isArray(d)?d:v}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
  const G={owned:"pie108.ys.owned",vibe:"pie108.ys.vibe"};
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const perm=(n,off=1)=>{const m=[2,5,7,3,11,13,1].find(x=>gcd(x,n)===1&&(n<3||x%n!==1));return [...Array(n).keys()].map(i=>(i*(m||1)+off)%n)};
  const match=(key,id)=>id===PERSONA&&Object.prototype.hasOwnProperty.call(DONE,key);
  const chip=(key,id)=>match(key,id)?'<span class="chip ok">🎧 '+esc(DONE[key])+' · Dive in</span>':"";
  const html=(key,id)=>match(key,id)?'<section id="pie-seekers" class="pie-ys" data-ys-key="'+esc(key)+'" aria-labelledby="pie-ys-title" lang="en"><p class="ys-load" role="status">Opening the Young Seekers lesson…</p></section>':"";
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
  const ECO=[["me","Me"],["friends","My friends"],["family","My family"],["world","My world"]];
  const MODES=[["solo","Solo"],["squad","With friends"],["family","With family"]];
  const RATE=["Not me","A little","Sometimes","Often","Very me"];
  const CALM=["Wired","Restless","Okay","Settled","Peaceful"];

  function render(root,s){
    const key=s.key,LK="pie108.ys."+key.split("/").slice(1).join(".");
    const st=Object.assign({g:{},sig:{},dd:{},ca:{},eco:{},own:{}},store.get(LK,{}));
    ["g","sig","dd","ca","eco","own"].forEach(k=>{if(!st[k]||typeof st[k]!=="object"||Array.isArray(st[k]))st[k]={}});
    if(!Array.isArray(st.g.flip))st.g.flip=[];if(!Array.isArray(st.sig.tried))st.sig.tried=[];if(!Array.isArray(st.dd.tried))st.dd.tried=[];
    if(!st.ca.r||typeof st.ca.r!=="object")st.ca.r={};
    const save=()=>store.set(LK,st);
    const q=sel=>root.querySelector(sel),qa=sel=>[...root.querySelectorAll(sel)];
    const bo=order.filter(k=>k.split("/")[0]===key.split("/")[0]),idx=bo.indexOf(key),prev=bo[idx-1],next=bo[idx+1];
    const sec=(id,letter,word,title,sub)=>'<div class="ys-sechead" id="ys-'+id+'"><span class="ys-letter" aria-hidden="true">'+letter+'</span><div><div class="ys-kicker">'+word+'</div><h3>'+title+'</h3>'+(sub?'<p class="ys-sub">'+sub+'</p>':"")+'</div></div>';
    const b=s.setup;
    /* ---------- markup ---------- */
    let h='<header class="ys-hero"><div class="ys-tag">'+esc(label(key))+' · Persona 03 · Young Seekers · Ages 11–14 · R-I-O</div>'+
      '<h2 id="pie-ys-title">'+s.title+'</h2><p class="ys-hook">'+s.hook+'</p>'+
      '<div class="ys-msg"><span class="ys-av" aria-hidden="true">'+esc(String(b.speaker).replace(/^(Lord |Śrī )/,"").charAt(0))+'</span><div><p class="ys-who"><b>'+b.speaker+'</b> <span>→ '+b.listener+' · '+b.place+'</span></p><p class="ys-said">'+b.scene+'</p></div></div>'+
      (s.line?'<p class="ys-line"><span>Verse line</span> '+s.line+'</p>':"")+
      '<nav class="ys-jump" aria-label="Lesson parts"><button type="button" data-ys-jump="r">R · Relate</button><button type="button" data-ys-jump="i">I · Inquire</button><button type="button" data-ys-jump="o">O · Own it</button></nav></header>';
    /* R — Relatability */
    h+='<section class="ys-part" aria-labelledby="ys-r-h">'+sec("r","R","Relatability","<span id=\"ys-r-h\">This is about your life too</span>","Start where you are. Then decode the verse and check the receipts.");
    h+='<div class="ys-real"><h4>💬 Real talk</h4><p>'+s.real.scene+'</p><p class="ys-bridge"><b>Where the verse meets it:</b> '+s.real.bridge+'</p></div>';
    h+='<div class="ys-block"><h4>🔍 Decode the verse</h4><p class="ys-sub">Tap each word to decode it, then star the one that hits hardest for you. Meanings come from Vedabase’s word-for-word list.</p><div class="ys-terms">'+
      s.words.map((w,i)=>'<div class="ys-term" data-ys-term="'+i+'"><button type="button" class="ys-flip" data-ys-flip="'+i+'" aria-expanded="false"><span lang="sa">'+w.sa+'</span></button><p class="ys-mean" data-ys-mean hidden>'+w.means+'</p><button type="button" class="ys-star" data-ys-star="'+i+'" aria-pressed="false" aria-label="Star '+esc(w.sa)+'">☆</button></div>').join("")+
      '</div><p class="ys-fb" data-ys-gfb role="status"></p></div>';
    h+='<aside class="ys-receipts" aria-label="What Śrīla Prabhupāda explains"><h4>'+(s.purport.head||"🧾 Receipts · what Śrīla Prabhupāda actually says")+'</h4><p>'+s.purport.intro+'</p><ol>'+s.purport.points.map(p=>'<li>'+p+'</li>').join("")+'</ol><small>A simple retelling of the purport, not a quotation. <a href="'+s.source+'" target="_blank" rel="noopener">Read the full purport on Vedabase ↗</a></small></aside>';
    h+='<div class="ys-block ys-signal"><h4>📡 Signal check</h4><p class="ys-sub">Your radar for fake is sharp. One of these is a real receipt from this verse; the other two are noise. Which is real?</p><div class="ys-opts" role="group" aria-label="Signal or noise">'+
      perm(s.signal.opts.length,2).map(o=>'<button type="button" class="ys-opt" data-ys-sig="'+o+'">'+s.signal.opts[o]+'</button>').join("")+'</div><p class="ys-fb" data-ys-sfb role="status"></p><p class="ys-why" data-ys-swhy hidden>'+s.signal.why+'</p></div>';
    h+='</section>';
    /* I — Identity Inquiry */
    h+='<section class="ys-part" aria-labelledby="ys-i-h">'+sec("i","I","Identity inquiry","<span id=\"ys-i-h\">Who do you want to be here?</span>","No lectures. Test the choices, then audit yourself honestly.");
    h+='<div class="ys-block"><h4>🧭 Dilemma decoder</h4><p class="ys-sit">'+s.dilemma.situation+'</p><div class="ys-opts" role="group" aria-label="Choose a path">'+
      perm(s.dilemma.paths.length,1).map(o=>'<button type="button" class="ys-opt" data-ys-dd="'+o+'">'+s.dilemma.paths[o].t+'</button>').join("")+'</div><div class="ys-out" data-ys-dout role="status"></div><p class="ys-take" data-ys-dtake hidden><b>The verse’s angle:</b> '+s.dilemma.takeaway+'</p></div>';
    h+='<div class="ys-block"><h4>📊 Clout audit</h4><p class="ys-sub">Be honest: how true is each one for you right now? Only you can see this.</p>'+
      s.audit.items.map((it,i)=>'<div class="ys-aud" data-ys-aud="'+i+'"><p class="ys-stmt">“'+it.s+'”</p><div class="ys-scale" role="group" aria-label="How true for me">'+RATE.map((r,n)=>'<button type="button" data-ys-rate="'+i+'" data-n="'+n+'" aria-pressed="false">'+r+'</button>').join("")+'</div><p class="ys-ins" data-ys-ins hidden><b>Anchor check:</b> '+it.insight+'</p></div>').join("")+
      '<label class="ys-ask"><span>'+s.audit.question+'</span><textarea data-ys-ask rows="3" placeholder="Write it for yourself. Nobody else sees this."></textarea></label></div>';
    h+='</section>';
    /* O — Ownership */
    h+='<section class="ys-part" aria-labelledby="ys-o-h">'+sec("o","O","Ownership","<span id=\"ys-o-h\">Make it yours</span>","Map it to your world, run the sound swap, and do one real thing.");
    h+='<div class="ys-block"><h4>🌐 Ecosystem map</h4><p class="ys-sub">'+s.eco.theme+' Write one short line for at least three circles.</p><div class="ys-eco"><div class="ys-core">'+esc(label(key))+'<br><small>'+s.title+'</small></div>'+
      ECO.map(([k,l])=>'<label class="ys-node ys-'+k+'"><b>'+l+'</b><span>'+s.eco[k]+'</span><input type="text" maxlength="140" data-ys-eco="'+k+'" placeholder="My line…"></label>').join("")+
      '</div><p class="ys-fb" data-ys-ecocount role="status"></p><button type="button" class="ys-btn ys-ghost ys-small" data-ys-ecocopy>Copy my map</button></div>';
    h+='<div class="ys-block ys-vibe"><h4>🎧 Vibe Shift · 7-day sound swap</h4><p>This week’s swap: turn down <b>'+s.vibe.out+'</b> and turn up <b>'+s.vibe.in+'</b>. '+s.vibe.why+'</p>'+
      '<p class="ys-sub">Each day you do your swap (about 10 minutes), log how settled you feel afterwards. Volume low, with a grown-up’s OK, and stop any time.</p>'+
      '<div class="ys-calm" role="group" aria-label="How settled do I feel today">'+CALM.map((c,n)=>'<button type="button" data-ys-calm="'+(n+1)+'" aria-pressed="false">'+(n+1)+' · '+c+'</button>').join("")+'</div>'+
      '<button type="button" class="ys-btn" data-ys-today>✔ I did my swap today</button><p class="ys-fb" data-ys-vfb role="status"></p>'+
      '<div class="ys-week" role="group" aria-label="This week’s swap days"></div></div>';
    h+='<div class="ys-block"><h4>✅ Own it · your action</h4><p class="ys-sub">Pick how you’ll do it. Same idea, your setting.</p><div class="ys-modes" role="group" aria-label="Choose a setting">'+
      MODES.map(([k,l])=>'<button type="button" data-ys-mode="'+k+'" aria-pressed="false">'+l+'</button>').join("")+'</div>'+
      '<p class="ys-task" data-ys-task role="status">Choose a setting to see your action.</p>'+
      '<label class="ys-field"><span>When will you do it?</span><input type="text" maxlength="80" data-ys-when placeholder="For example: Thursday after school"></label>'+
      '<label class="ys-check"><input type="checkbox" data-ys-done> I did it</label><p class="ys-fb" data-ys-ofb role="status"></p>'+
      '<label class="ys-field"><span>What did you notice?</span><textarea data-ys-noticed rows="2" maxlength="400"></textarea></label>'+
      '<label class="ys-field"><span>My takeaway, in one line of my own</span><input type="text" maxlength="140" data-ys-take placeholder="I own this: …"></label>'+
      '<div class="ys-card" data-ys-takecard hidden></div></div>';
    h+='<div class="ys-block ys-log"><h4>📈 Seeker log</h4><ul class="ys-checks">'+
      ["Decode every word","Pass the signal check","Decode the dilemma","Finish the clout audit","Map three circles or more","Own your action"].map((t,i)=>'<li data-ys-c'+(i+1)+'>'+t+'</li>').join("")+'</ul>'+
      '<p class="ys-closed" data-ys-closed hidden>'+s.badge+'</p>'+
      '<div class="ys-stats"><div><b data-ys-s1></b> lessons owned</div><div><b data-ys-s2></b> swap days this week</div></div>'+
      '<div class="ys-nav">'+(prev?'<button type="button" class="ys-btn ys-ghost" data-ys-go="'+prev+'">◀ '+esc(label(prev))+'</button>':'')+
      (next?'<button type="button" class="ys-btn ys-ghost" data-ys-go="'+next+'">'+esc(label(next))+' ▶</button>':(key==="bg/18/78"?'<small>🎉 You reached the end of the Bhagavad-gītā. Respect, Young Seeker.</small>':'<small>More Young Seekers lessons are on the way.</small>'))+'</div></div>';
    h+='</section>';
    h+='<div class="ys-note"><h3>For parents & mentors</h3>'+s.note.paras.map(p=>'<p>'+p+'</p>').join("")+'<p><a href="'+s.source+'" target="_blank" rel="noopener">Read the original verse, word meanings, translation and purport on Vedabase ↗</a></p><small>No microphone, account or AI service is needed. Progress stays in this browser when storage is available.</small></div>';
    root.innerHTML=h;

    /* ---------- behaviour ---------- */
    const setMsg=(el,t)=>{if(el)el.textContent=t};
    const tick=(n,on)=>{const li=q("[data-ys-c"+n+"]");if(li)li.classList.toggle("ok",!!on)};
    const doneFlags=()=>[st.g.flip.length>=s.words.length,!!st.sig.done,!!st.dd.done,Object.keys(st.ca.r).length>=s.audit.items.length,ecoCount()>=3,!!(st.own.done&&st.own.mode)];
    const ecoCount=()=>ECO.filter(([k])=>typeof st.eco[k]==="string"&&st.eco[k].trim()).length;
    function refresh(){
      const f=doneFlags();f.forEach((v,i)=>tick(i+1,v));
      const all=f.every(Boolean);const owned=store.get(G.owned,{});
      if(all&&!owned[key]){owned[key]=1;store.set(G.owned,owned)}
      q("[data-ys-closed]").hidden=!all;
      q("[data-ys-s1]").textContent=String(Object.keys(store.get(G.owned,{})).length);
      const V=vibe();const wk=weekDays().map(dstr);q("[data-ys-s2]").textContent=wk.filter(d=>V.days[d]&&V.days[d].done).length+"/7";
    }
    /* decode words */
    const drawWords=()=>{s.words.forEach((w,i)=>{const box=q('[data-ys-term="'+i+'"]');const on=st.g.flip.includes(i);box.classList.toggle("open",on);box.querySelector("[data-ys-mean]").hidden=!on;box.querySelector("[data-ys-flip]").setAttribute("aria-expanded",on?"true":"false");
      const star=box.querySelector("[data-ys-star]");const isS=st.g.star===i;star.textContent=isS?"★":"☆";star.setAttribute("aria-pressed",isS?"true":"false")});
      const n=st.g.flip.length;setMsg(q("[data-ys-gfb]"),n>=s.words.length?(typeof st.g.star==="number"?"All decoded. You starred “"+s.words[st.g.star].sa+"”: keep that word with you this week.":"All decoded. Now star the one that hits hardest."):n+" of "+s.words.length+" decoded.")};
    qa("[data-ys-flip]").forEach(bt=>bt.addEventListener("click",()=>{const i=+bt.dataset.ysFlip;if(!st.g.flip.includes(i))st.g.flip.push(i);save();drawWords();refresh()}));
    qa("[data-ys-star]").forEach(bt=>bt.addEventListener("click",()=>{const i=+bt.dataset.ysStar;if(!st.g.flip.includes(i)){setMsg(q("[data-ys-gfb]"),"Decode that word first, then star it.");return}st.g.star=st.g.star===i?null:i;save();drawWords()}));
    /* signal check: option 0 is the real receipt */
    const drawSig=()=>{st.sig.tried.forEach(o=>{const bt=q('[data-ys-sig="'+o+'"]');if(bt){bt.disabled=true;bt.classList.add(o===0?"good":"bad")}});
      if(st.sig.done){qa("[data-ys-sig]").forEach(bt=>bt.disabled=true);q("[data-ys-swhy]").hidden=false;setMsg(q("[data-ys-sfb]"),st.sig.tried.length===1?"Signal found on the first try. That radar works.":"Signal found. Noise often sounds confident, so check the source.")}};
    qa("[data-ys-sig]").forEach(bt=>bt.addEventListener("click",()=>{const o=+bt.dataset.ysSig;if(st.sig.done)return;if(!st.sig.tried.includes(o))st.sig.tried.push(o);
      if(o===0)st.sig.done=true;else setMsg(q("[data-ys-sfb]"),"That’s noise. It sounds plausible, but it isn’t what this verse or purport says. Try again.");save();drawSig();refresh()}));
    /* dilemma: path 0 is the one the verse supports */
    const drawDD=()=>{const out=q("[data-ys-dout]");const last=st.dd.tried[st.dd.tried.length-1];
      st.dd.tried.forEach(o=>{const bt=q('[data-ys-dd="'+o+'"]');if(bt){bt.disabled=true;bt.classList.add(o===0?"good":"bad")}});
      if(typeof last==="number"&&s.dilemma.paths[last]){out.innerHTML='<p><b>'+(last===0?"This path:":"What happens:")+'</b> '+s.dilemma.paths[last].out+'</p>'+(last===0?"":'<p class="ys-hint">Try another path.</p>')}
      if(st.dd.done){qa("[data-ys-dd]").forEach(bt=>bt.disabled=true);q("[data-ys-dtake]").hidden=false}};
    qa("[data-ys-dd]").forEach(bt=>bt.addEventListener("click",()=>{const o=+bt.dataset.ysDd;if(st.dd.done)return;if(!st.dd.tried.includes(o))st.dd.tried.push(o);if(o===0)st.dd.done=true;save();drawDD();refresh()}));
    /* clout audit */
    const drawAud=()=>{s.audit.items.forEach((_,i)=>{const v=st.ca.r[i];const box=q('[data-ys-aud="'+i+'"]');box.querySelectorAll("[data-ys-rate]").forEach(bt=>{const on=+bt.dataset.n===v;bt.setAttribute("aria-pressed",on?"true":"false");bt.classList.toggle("on",on)});box.querySelector("[data-ys-ins]").hidden=typeof v!=="number"})};
    qa("[data-ys-rate]").forEach(bt=>bt.addEventListener("click",()=>{const i=+bt.dataset.ysRate,n=+bt.dataset.n;st.ca.r[i]=n;save();drawAud();refresh()}));
    const ask=q("[data-ys-ask]");ask.value=typeof st.ca.ask==="string"?st.ca.ask:"";ask.addEventListener("input",()=>{st.ca.ask=ask.value.slice(0,1200);save()});
    /* ecosystem */
    const drawEco=()=>{const n=ecoCount();setMsg(q("[data-ys-ecocount]"),n+" of 4 circles mapped"+(n>=3?". Your verse now has a home in your world.":"."))};
    qa("[data-ys-eco]").forEach(inp=>{const k=inp.dataset.ysEco;inp.value=typeof st.eco[k]==="string"?st.eco[k]:"";inp.addEventListener("input",()=>{st.eco[k]=inp.value.slice(0,140);save();drawEco();refresh()})});
    q("[data-ys-ecocopy]").addEventListener("click",()=>{const t=label(key)+" · "+s.title.replace(/<[^>]*>/g,"")+"\n"+ECO.map(([k,l])=>l+": "+(st.eco[k]||"")).join("\n");
      try{navigator.clipboard.writeText(t).then(()=>setMsg(q("[data-ys-ecocount]"),"Map copied."),()=>setMsg(q("[data-ys-ecocount]"),"Copy didn’t work here. Select the lines instead."))}catch{setMsg(q("[data-ys-ecocount]"),"Copy didn’t work here. Select the lines instead.")}});
    /* vibe shift (global week log) */
    function vibe(){const v=store.get(G.vibe,{});if(!v.days||typeof v.days!=="object"||Array.isArray(v.days))v.days={};return v}
    let calmPick=null;
    const drawVibe=()=>{const V=vibe(),today=dstr(new Date()),t=V.days[today];
      qa("[data-ys-calm]").forEach(bt=>{const n=+bt.dataset.ysCalm;const on=(calmPick!=null?calmPick:(t&&t.calm))===n;bt.classList.toggle("on",on);bt.setAttribute("aria-pressed",on?"true":"false")});
      q(".ys-week").innerHTML=weekDays().map((d,i)=>{const e=V.days[dstr(d)];return '<span class="'+(e&&e.done?"on":"")+'" role="img" aria-label="'+DAYN[i]+': '+(e&&e.done?"swapped"+(e.calm?", settled "+e.calm+" of 5":""):"not yet")+'">'+DAYN[i]+(e&&e.calm?'<small>'+e.calm+'</small>':"")+'</span>'}).join("")};
    qa("[data-ys-calm]").forEach(bt=>bt.addEventListener("click",()=>{calmPick=+bt.dataset.ysCalm;const V=vibe(),today=dstr(new Date());if(V.days[today]){V.days[today].calm=calmPick;store.set(G.vibe,V)}drawVibe()}));
    q("[data-ys-today]").addEventListener("click",()=>{const V=vibe(),today=dstr(new Date());const prevE=V.days[today]||{};V.days[today]={done:true,calm:calmPick!=null?calmPick:(prevE.calm||null)};
      const keep=new Set(weekDays().map(dstr).concat(Object.keys(V.days).sort().slice(-60)));Object.keys(V.days).forEach(k=>{if(!keep.has(k))delete V.days[k]});store.set(G.vibe,V);
      setMsg(q("[data-ys-vfb]"),V.days[today].calm?"Logged. Settled level today: "+V.days[today].calm+" of 5.":"Logged. Tap a number to note how settled you feel.");drawVibe();refresh()});
    /* own it */
    const T={solo:s.own.solo,squad:s.own.squad,family:s.own.family};
    const drawOwn=()=>{qa("[data-ys-mode]").forEach(bt=>{const on=bt.dataset.ysMode===st.own.mode;bt.classList.toggle("on",on);bt.setAttribute("aria-pressed",on?"true":"false")});
      q("[data-ys-task]").innerHTML=st.own.mode&&T[st.own.mode]?'<b>Your action:</b> '+T[st.own.mode]:"Choose a setting to see your action.";
      q("[data-ys-done]").checked=!!st.own.done;
      const tk=q("[data-ys-takecard]");const tv=typeof st.own.take==="string"?st.own.take.trim():"";tk.hidden=!tv;tk.textContent=tv?"🪪 My takeaway · "+label(key)+": "+tv:""};
    qa("[data-ys-mode]").forEach(bt=>bt.addEventListener("click",()=>{st.own.mode=bt.dataset.ysMode;save();drawOwn();refresh()}));
    const when=q("[data-ys-when]"),noticed=q("[data-ys-noticed]"),take=q("[data-ys-take]");
    when.value=typeof st.own.when==="string"?st.own.when:"";noticed.value=typeof st.own.noticed==="string"?st.own.noticed:"";take.value=typeof st.own.take==="string"?st.own.take:"";
    when.addEventListener("input",()=>{st.own.when=when.value.slice(0,80);save()});noticed.addEventListener("input",()=>{st.own.noticed=noticed.value.slice(0,400);save()});
    take.addEventListener("input",()=>{st.own.take=take.value.slice(0,140);save();drawOwn()});
    q("[data-ys-done]").addEventListener("change",e=>{if(e.target.checked&&!st.own.mode){e.target.checked=false;setMsg(q("[data-ys-ofb]"),"Pick a setting first, so you know exactly what you’re doing.");return}
      st.own.done=e.target.checked;save();setMsg(q("[data-ys-ofb]"),st.own.done?"Owned. That counts more than any like.":"");drawOwn();refresh()});
    /* nav */
    qa("[data-ys-jump]").forEach(bt=>bt.addEventListener("click",()=>{const t=q("#ys-"+bt.dataset.ysJump);if(t&&t.scrollIntoView)t.scrollIntoView({behavior:"smooth",block:"start"})}));
    qa("[data-ys-go]").forEach(bt=>bt.onclick=()=>{const gp=bt.dataset.ysGo.split("/");if(typeof setVerse==="function")setVerse(gp[0],gp.slice(1),true);else location.hash=gp.join("-")});
    drawWords();drawSig();drawDD();drawAud();drawEco();drawVibe();drawOwn();refresh();
  }
  function bind(root){
    if(!root)return;const key=root.dataset.ysKey;
    load(key).then(s=>{if(root.isConnected)render(root,Object.assign({key},s))}).catch(()=>{if(root.isConnected)root.innerHTML='<p class="ys-load" role="status">This lesson could not load. Check your connection and refresh the page.</p>'});
  }
  return {define,bind,html,chip,match,DONE};
})();
