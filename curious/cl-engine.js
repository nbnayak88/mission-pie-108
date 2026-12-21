/* Curious Learners (NEP-B, ages 8–11) · Bhagavad-gītā lessons · C-A-R engine
   Curiosity (Mission Briefing, Predict-a-Fact, Word Builder, Purport Decoder)
   Application (Logic Duel, Field Mission)
   Record (Mind-Puppy Challenge, Cosmic Blueprint, Progress Log).
   Lessons live in curious/bg/CC/V.js and call PIE_CURIOUS.define(key, spec).
   Everything is saved only in this browser. No accounts, no scores against others. */
window.PIE_CURIOUS=(function(){
  "use strict";
  const PERSONA="nep-b",VER="103",BASE=(document.currentScript&&document.currentScript.src)?document.currentScript.src.replace(/cl-engine\.js.*$/,""):"curious/";
  const DONE={
    "bg/1/1":"The Question That Opens the Gītā",
    "bg/1/2":"The Fear Behind the Words",
    "bg/1/3":"The Generous Teacher",
    "bg/1/4":"Measuring Strength with Fear",
    "bg/1/5":"The Hero Catalogue",
    "bg/1/6":"Young and Brave",
    "bg/1/7":"Take Note!",
    "bg/1/8":"The Family Map",
    "bg/1/9":"Whose Side Are You On?",
    "bg/1/10":"The Bragging Balloon",
    "bg/1/11":"Everyone at Their Post",
    "bg/1/12":"The Lion’s Roar Message",
    "bg/1/13":"The Great Sound",
    "bg/1/14":"Where Kṛṣṇa Is",
    "bg/1/15":"Names That Mean Something",
    "bg/1/16-18":"Honest, but Kind",
    "bg/1/19":"The Sound That Shook Hearts",
    "bg/1/20":"The Flag with Hanumān",
    "bg/1/21-22":"The Lord Who Drives for His Friend",
    "bg/1/23":"Birds of a Feather",
    "bg/1/24":"The Conqueror of Sleep",
    "bg/1/25":"Kṛṣṇa Knows the Heart",
    "bg/1/26":"Family on Both Sides",
    "bg/1/27":"A Heart Full of Compassion",
    "bg/1/28":"Soft Heart, Not Weak Heart",
    "bg/1/29":"Two Kinds of Shivers",
    "bg/1/30":"When Thoughts Spin",
    "bg/1/31":"Where Real Happiness Lives",
    "bg/1/32-35":"Please Govinda First",
    "bg/1/36":"Gentle, but Never a Coward",
    "bg/1/37-38":"The Fog of Greed",
    "bg/1/39":"Elders Keep the Lamp Lit",
    "bg/1/40":"Protected Families, Peaceful World",
    "bg/1/41":"One Offering, Many Blessings",
    "bg/1/42":"Leaders Who Know the Way",
    "bg/1/43":"Knowledge by Hearing",
    "bg/1/44":"Stop and Think",
    "bg/1/45":"Fair Play and a Soft Heart",
    "bg/1/46":"Ready to Hear: Chapter 1 Blueprint",
    "bg/2/1":"Saving the Person, Not the Coat",
    "bg/2/2":"Bhagavān: Full in Six Ways",
    "bg/2/3":"Uttiṣṭha! Stand Up!",
    "bg/2/4":"Respect for Elders",
    "bg/2/5":"Gains That Feel Spoiled",
    "bg/2/6":"Stuck Between Two Choices",
    "bg/2/7":"The First Disciple",
    "bg/2/8":"What Riches Can’t Fix",
    "bg/2/9":"Silence Before the Answer",
    "bg/2/10":"Kṛṣṇa Smiles",
    "bg/2/11":"Body and Soul: The First Lesson",
    "bg/2/12":"Always Existing, Always Me",
    "bg/2/13":"Changing Bodies, Same Me",
    "bg/2/14":"Weather Inside, Duty Outside",
    "bg/2/15":"Steady Through Ups and Downs",
    "bg/2/16":"The Truth Seers’ Report",
    "bg/2/17":"Consciousness Everywhere",
    "bg/2/18":"The Light That Keeps the Body Going",
    "bg/2/19":"Every Creature Has a Soul",
    "bg/2/20":"The Soul Has No Birthday",
    "bg/2/21":"Knowledge Guides Every Use",
    "bg/2/22":"New Clothes, Same Wearer",
    "bg/2/23":"Nothing Can Touch the Soul",
    "bg/2/24":"Souls Everywhere in Kṛṣṇa’s World",
    "bg/2/25":"Invisible but Real",
    "bg/2/26":"Answering Every “What If”",
    "bg/2/27":"Accept What Must Happen, Do Your Part",
    "bg/2/28":"Built Up, Packed Away",
    "bg/2/29":"The Amazing Soul",
    "bg/2/30":"Soul Lessons Recap",
    "bg/2/31":"My Duty, Without Wobbling",
    "bg/2/32":"A Happy Chance to Protect",
    "bg/2/33":"A Good Name Earned by Duty",
    "bg/2/34":"Courage With Your Best Friend",
    "bg/2/35":"Honest About My Reasons",
    "bg/2/36":"Words That Should Not Be Said",
    "bg/2/37":"Get Up With Determination",
    "bg/2/38":"Do It for Kṛṣṇa",
    "bg/2/39":"A New Lesson: Untying the Knots",
    "bg/2/40":"Nothing for Kṛṣṇa Is Ever Lost",
    "bg/2/41":"Water the Root",
    "bg/2/42-43":"Pretty Isn’t Always Good",
    "bg/2/44":"A Settled Mind",
    "bg/2/45":"Free From Worry About Getting and Keeping",
    "bg/2/46":"The Great Lake of the Holy Name",
    "bg/2/47":"My Part, Kṛṣṇa’s Fruit",
    "bg/2/48":"Balanced Like a Yogi",
    "bg/2/49":"Don’t Be a Miser With Your Treasure",
    "bg/2/50":"Yoga: The Art of All Work",
    "bg/2/51":"The Boat of the Lotus Feet",
    "bg/2/52":"Out of the Tangled Forest",
    "bg/2/53":"A Compass That Points to Kṛṣṇa",
    "bg/2/54":"Arjuna’s Big Question",
    "bg/2/55":"A Heart Full of Kṛṣṇa",
    "bg/2/56":"Steady Heart in Sun and Storm",
    "bg/2/57":"Steady on the Seesaw",
    "bg/2/58":"Wise Like a Tortoise",
    "bg/2/59":"A Higher Taste",
    "bg/2/60":"When the Senses Pull Hard",
    "bg/2/61":"Every Sense for Kṛṣṇa",
    "bg/2/62":"The Wanting Chain",
    "bg/2/63":"When the Anger Fog Rolls In",
    "bg/2/64":"What Would Kṛṣṇa Like?",
    "bg/2/65":"Happy Heart, Clear Mind",
    "bg/2/66":"The Peace Formula",
    "bg/2/67":"One Wind Can Turn the Boat",
    "bg/2/68":"Strong Helpers for a Little Sādhaka",
    "bg/2/69":"Wide Awake to Kṛṣṇa",
    "bg/2/70":"Calm as the Ocean",
    "bg/2/71":"Turn Your Wants Toward Kṛṣṇa",
    "bg/2/72":"Chapter 2 Recap: Living in Kṛṣṇa’s Kingdom",
    "bg/3/1":"Busy Helpers of Kṛṣṇa",
    "bg/3/2":"One Clear Answer, Please",
    "bg/3/3":"Learn and Love",
    "bg/3/4":"You Grow by Doing",
    "bg/3/5":"Never Still: Busy for Kṛṣṇa",
    "bg/3/6":"Same Inside and Outside",
    "bg/3/7":"The Sincere Sweeper",
    "bg/3/8":"My Daily Duties",
    "bg/3/9":"Work as a Gift for Viṣṇu",
    "bg/3/10":"The Kīrtana Gift for This Age",
    "bg/3/11":"The Helping Circle",
    "bg/3/12":"Offer It Back With Thanks",
    "bg/3/13":"Kṛṣṇa’s Plate Comes First",
    "bg/3/14":"The Wheel of Rain and Grain",
    "bg/3/15":"Instructions From the Lord’s Breath",
    "bg/3/16":"My Precious Human Life",
    "bg/3/17":"Happy From the Inside",
    "bg/3/18":"Under Kṛṣṇa’s Shelter",
    "bg/3/19":"Kṛṣṇa’s Happy Messenger",
    "bg/3/20":"King Janaka’s Example",
    "bg/3/21":"Footsteps of Great Devotees",
    "bg/3/22":"Kṛṣṇa Has Everything, Yet He Helps",
    "bg/3/23":"Wide Awake and Careful",
    "bg/3/24":"Follow Kṛṣṇa, Don’t Copy His Powers",
    "bg/3/25":"Same Outside, Different Inside",
    "bg/3/26":"Gentle Invitations, Not Bossy Words",
    "bg/3/27":"Who Really Did It?",
    "bg/3/28":"I Know Who I Am",
    "bg/3/29":"Quiet Practice, Kind Sharing",
    "bg/3/30":"Everything Is Kṛṣṇa’s",
    "bg/3/31":"Keep Trying With Faith",
    "bg/3/32":"Happy for Others",
    "bg/3/33":"My Nature, Turned to Kṛṣṇa",
    "bg/3/34":"Likes and Dislikes Aren’t the Boss",
    "bg/3/35":"My Own Part in Kṛṣṇa’s Band",
    "bg/3/36":"Arjuna’s Honest Question",
    "bg/3/37":"Keep the Milk Sweet",
    "bg/3/38":"Polish the Heart-Mirror",
    "bg/3/39":"The Fire That’s Never Full",
    "bg/3/40":"Where Selfish Wanting Hides",
    "bg/3/41":"Start Early, Grow Straight",
    "bg/3/42":"The Ladder Inside Me",
    "bg/3/43":"Chapter 3 Recap: Strong in Kṛṣṇa",
    "bg/4/1":"A Message Passed Down Just as It Is",
    "bg/4/2":"Mend the Golden Chain",
    "bg/4/3":"A Secret Shared With a Friend",
    "bg/4/4":"Arjuna Asks for Everyone",
    "bg/4/5":"Kṛṣṇa Remembers Everything",
    "bg/4/6":"Kṛṣṇa Appears Like the Sun",
    "bg/4/7":"Whenever Goodness Fades",
    "bg/4/8":"Kṛṣṇa Comes for His Devotees",
    "bg/4/9":"Divine Pastimes, Sweet as Honey",
    "bg/4/10":"Step by Step to Kṛṣṇa’s Love",
    "bg/4/11":"Kṛṣṇa Loves Us Back",
    "bg/4/12":"Quick Bubbles or Forever Treasure?",
    "bg/4/13":"Every Part Matters",
    "bg/4/14":"Rain Falls on Every Seed",
    "bg/4/15":"Shine Every Day, Like the Sun-God",
    "bg/4/16":"When Puzzled, Ask the Great Devotees",
    "bg/4/17":"Three Kinds of Doing",
    "bg/4/18":"Busy Yet Free",
    "bg/4/19":"The Knowledge Fire",
    "bg/4/20":"Do My Best, Then Let Go",
    "bg/4/21":"Like a Hand Helping the Whole Body",
    "bg/4/22":"Steady in Win or Lose",
    "bg/4/23":"Melting Into Transcendence",
    "bg/4/24":"Everything Touched by Kṛṣṇa",
    "bg/4/25":"Every Offering Is for Kṛṣṇa",
    "bg/4/26":"Good Food for My Ears",
    "bg/4/27":"Turning the Lamp Inward",
    "bg/4/28":"Many Ways of Giving",
    "bg/4/29":"Give the Horses a Job",
    "bg/4/30":"The Sweet Nectar Left Over",
    "bg/4/31":"A Garden Needs Water",
    "bg/4/32":"Different Gifts, Same Goal",
    "bg/4/33":"Knowing Why Makes It Shine",
    "bg/4/34":"Bow, Ask, Serve",
    "bg/4/35":"Everyone Is Kṛṣṇa’s",
    "bg/4/36":"The Boat of Knowledge",
    "bg/4/37":"The Bright Fire of Knowing",
    "bg/4/38":"Ripening in Time",
    "bg/4/39":"Trust, Chant, Find Peace",
    "bg/4/40":"Stuck at the Door of Maybe",
    "bg/4/41":"Snip the Doubt-Strings",
    "bg/4/42":"Chapter 4 Recap: Stand Up Tall",
    "bg/5/1":"Stop, or Do It for Kṛṣṇa?",
    "bg/5/2":"Use It for Kṛṣṇa",
    "bg/5/3":"A Drop of Kṛṣṇa’s Ocean",
    "bg/5/4":"Find the Root, Water the Root",
    "bg/5/5":"Two Doors, One Temple",
    "bg/5/6":"Busy Hands, Happy Heart",
    "bg/5/7":"Dear to Everyone",
    "bg/5/8-9":"My Senses Are Kṛṣṇa’s Helpers",
    "bg/5/10":"Like a Lotus Leaf in Water",
    "bg/5/11":"All of Me for Kṛṣṇa",
    "bg/5/12":"Peace Comes When I Give It to Kṛṣṇa",
    "bg/5/13":"The City With Nine Gates",
    "bg/5/14":"Who Makes My Hair Grow?",
    "bg/5/15":"Clouds Over the Sun",
    "bg/5/16":"The Sun Comes Up Inside",
    "bg/5/17":"Every Arrow Points to Kṛṣṇa",
    "bg/5/18":"Seeing Kṛṣṇa’s Friend in Everyone",
    "bg/5/19":"The Balanced Heart",
    "bg/5/20":"Steady Like a Tree Trunk",
    "bg/5/21":"The Happiness Well Inside",
    "bg/5/22":"The Ice Cream That Melts",
    "bg/5/23":"Riding the Big Wave of Feelings",
    "bg/5/24":"A Lamp That Shines Inside",
    "bg/5/25":"The Best Gift to Share",
    "bg/5/26":"The Tortoise Who Thinks of Her Eggs",
    "bg/5/27-28":"Free From Fear, Anger and Grabbing",
    "bg/5/29":"Chapter 5 Recap: Kṛṣṇa, My Best Friend",
    "bg/6/1":"The Real Yogī Does the Work",
    "bg/6/2":"Two Names for One Treasure",
    "bg/6/3":"The Yoga Ladder",
    "bg/6/4":"A Heart That Is Already Full",
    "bg/6/5":"Friend or Foe: The Mind",
    "bg/6/6":"Coaching My Mind",
    "bg/6/7":"Steady in Sun and Rain",
    "bg/6/8":"The Map and the Journey",
    "bg/6/9":"The Fair Referee",
    "bg/6/10":"Mission Headquarters: A Quiet Kṛṣṇa Space",
    "bg/6/11-12":"The Launch Pad Seat",
    "bg/6/13-14":"Standing Tall Like a Flagpole",
    "bg/6/15":"Mission to the Glowing Planets",
    "bg/6/16":"The Bicycle Tyre: Just Right",
    "bg/6/17":"My Balanced Day Pie Chart",
    "bg/6/18":"King Ambarīṣa’s Job Board",
    "bg/6/19":"The Lamp Where No Wind Blows",
    "bg/6/20-23":"The Treasure No One Can Steal",
    "bg/6/24":"The Sparrow and the Ocean",
    "bg/6/25":"One Stair at a Time",
    "bg/6/26":"Reel In the Kite",
    "bg/6/27":"The Calm Lake",
    "bg/6/28":"The Phone Line to Kṛṣṇa",
    "bg/6/29":"Kṛṣṇa’s Address: Every Heart",
    "bg/6/30":"Never Lost: Kṛṣṇa’s GPS",
    "bg/6/31":"One Sun, Many Reflections",
    "bg/6/32":"In Their Shoes",
    "bg/6/33":"Arjuna’s Honest Question",
    "bg/6/34":"The Chariot of the Body",
    "bg/6/35":"Practice and Letting Go",
    "bg/6/36":"Fire and Water",
    "bg/6/37":"Arjuna’s What-If Question",
    "bg/6/38":"The Little Cloud’s Worry",
    "bg/6/39":"The Doubt Cutter",
    "bg/6/40":"Nothing Good Is Ever Lost",
    "bg/6/41":"A Fresh Start From Kṛṣṇa",
    "bg/6/42":"A Wise Family: A Rare Gift",
    "bg/6/43":"Kṛṣṇa Saves Your Page",
    "bg/6/44":"The Magnet of the Holy Name",
    "bg/6/45":"The Long Journey Reaches Home",
    "bg/6/46":"Be a Yogī, Arjuna!",
    "bg/6/47":"Chapter 6 Recap: Everest of Yoga",
    "bg/7/1":"The Complete File on Kṛṣṇa",
    "bg/7/2":"The Main Power Switch",
    "bg/7/3":"The Rarest Find",
    "bg/7/4":"The Eight-Element Lab",
    "bg/7/5":"The Driver and the Car",
    "bg/7/6":"The Battery Inside",
    "bg/7/7":"The Thread That Holds It All",
    "bg/7/8":"The Sense Lab: Find Kṛṣṇa",
    "bg/7/9":"Scent Detective",
    "bg/7/10":"Inside the Seed",
    "bg/7/11":"Strength That Shields",
    "bg/7/12":"The King and His Laws",
    "bg/7/13":"Behind the Costume",
    "bg/7/14":"Three Strong Ropes",
    "bg/7/15":"Four Traps on the Path",
    "bg/7/16":"Four Knocks on the Door",
    "bg/7/17":"Best Friends Both Ways",
    "bg/7/18":"Every Visitor Is a Great Soul",
    "bg/7/19":"Vāsudeva Is Everything",
    "bg/7/20":"Go Straight to the King",
    "bg/7/21":"Kṛṣṇa Lets You Choose",
    "bg/7/22":"Every Gift Has the Same Sender",
    "bg/7/23":"Water the Root",
    "bg/7/24":"Kṛṣṇa’s Form Is Forever",
    "bg/7/25":"The Curtain That Lifts for Love",
    "bg/7/26":"The Timeline Keeper",
    "bg/7/27":"Off the Seesaw",
    "bg/7/28":"A Strong, Steady Promise",
    "bg/7/29":"The Soul Never Gets Old",
    "bg/7/30":"Chapter 7 Recap: Knowing Kṛṣṇa Always",
    "bg/8/1":"Seven Big Questions",
    "bg/8/2":"The Swan and the Lotus",
    "bg/8/3":"Who Am I, Really?",
    "bg/8/4":"The Universe as a Giant Body",
    "bg/8/5":"Practice for the Big Concert",
    "bg/8/6":"The Playlist in Your Head",
    "bg/8/7":"Both Hands Busy",
    "bg/8/8":"Becoming What You Think",
    "bg/8/9":"Kṛṣṇa’s Amazing Résumé",
    "bg/8/10":"Steady as a Mountain",
    "bg/8/11":"The Sound of Oṁ",
    "bg/8/12":"The Doors of the Body-House",
    "bg/8/13":"Kṛṣṇa’s Own Sound",
    "bg/8/14":"Easy to Reach",
    "bg/8/15":"The Forever Home",
    "bg/8/16":"The Elevator That Always Comes Back",
    "bg/8/17":"Brahmā’s Super-Long Day",
    "bg/8/18":"The Universe Wakes and Rests",
    "bg/8/19":"Off the Merry-Go-Round",
    "bg/8/20":"The World That Never Breaks",
    "bg/8/21":"Tour of Goloka Vṛndāvana",
    "bg/8/22":"The Only Key Is Love",
    "bg/8/23":"Trust the Pilot",
    "bg/8/24":"The Bright Path",
    "bg/8/25":"A Holiday on the Moon",
    "bg/8/26":"Two Roads",
    "bg/8/27":"Never Lost on the Map",
    "bg/8/28":"Chapter 8 Recap: One Step Does It All",
    "bg/9/1":"The Top-Secret File",
    "bg/9/2":"The King of All Subjects",
    "bg/9/3":"Faith Grows in Good Company",
    "bg/9/4":"Everywhere, Yet a Person",
    "bg/9/5":"No Heavy Lifting",
    "bg/9/6":"The Wind Inside the Sky",
    "bg/9/7":"Tidy Away, Bring Out Again",
    "bg/9/8":"Bubbles from Mahā-Viṣṇu",
    "bg/9/9":"The Fair Umpire",
    "bg/9/10":"Nature, the Busy Helper",
    "bg/9/11":"Not an Ordinary Boy",
    "bg/9/12":"A Lamp Without Oil",
    "bg/9/13":"Profile of a Great Soul",
    "bg/9/14":"Four Habits of Great Souls",
    "bg/9/15":"Near and Far",
    "bg/9/16":"Kṛṣṇa in Every Part of the Offering",
    "bg/9/17":"The Family Tree of Everything",
    "bg/9/18":"Kṛṣṇa’s Twelve Names for Himself",
    "bg/9/19":"The Weather Controller",
    "bg/9/20":"The Real Prize of Studying",
    "bg/9/21":"Good-Deed Points Run Out",
    "bg/9/22":"Kṛṣṇa’s Delivery Promise",
    "bg/9/23":"Every Gift Reaches the Root",
    "bg/9/24":"The Real Enjoyer of the Party",
    "bg/9/25":"Where the Compass Points",
    "bg/9/26":"The Smallest Gift, the Biggest Love",
    "bg/9/27":"Whatever You Do",
    "bg/9/28":"Untangled",
    "bg/9/29":"Fair to All, Close to Friends",
    "bg/9/30":"The Moon Still Shines",
    "bg/9/31":"Say It Loud!",
    "bg/9/32":"Everyone Is Welcome",
    "bg/9/33":"A Visit Here, Home With Kṛṣṇa",
    "bg/9/34":"Chapter 9 Recap: Head, Heart, Hands, Bow",
    "bg/10/1":"Six Treasures of Bhagavān",
    "bg/10/2":"Older Than the Oldest Sage",
    "bg/10/3":"No Birthday Candles",
    "bg/10/4-5":"The Quality Catalogue",
    "bg/10/6":"The Universe’s Family Tree",
    "bg/10/7":"The More You Know, the More You Love",
    "bg/10/8":"The Source of Everything",
    "bg/10/9":"The Best Conversations",
    "bg/10/10":"Kṛṣṇa’s Inside Help",
    "bg/10/11":"The Lamp in the Heart",
    "bg/10/12-13":"Arjuna’s Big Yes",
    "bg/10/14":"All True, Every Word",
    "bg/10/15":"Only Kṛṣṇa Knows Kṛṣṇa",
    "bg/10/16":"Asking for Everyone",
    "bg/10/17":"Reminders Everywhere",
    "bg/10/18":"Never Enough Nectar",
    "bg/10/19":"The Endless Treasure Chest",
    "bg/10/20":"Kṛṣṇa, Beginning to End",
    "bg/10/21":"Sky Treasures",
    "bg/10/22":"The Spark of Life",
    "bg/10/23":"Four More Wonders",
    "bg/10/24":"Teacher, Leader, Ocean",
    "bg/10/25":"The Sound Offering",
    "bg/10/26":"Shade, Song and Wisdom",
    "bg/10/27":"The Ocean’s Surprise Gifts",
    "bg/10/28":"Thunder Power and the Endless-Milk Cows",
    "bg/10/29":"The Endless Serpent and the Fair Rule-Keeper",
    "bg/10/30":"Prahlāda, the Lion and Garuḍa",
    "bg/10/31":"Wind, Rāma, Sea Giant and Gaṅgā",
    "bg/10/32":"Looking for the Real Answer",
    "bg/10/33":"Kṛṣṇa Is the Letter A",
    "bg/10/34":"Seven Character Jewels",
    "bg/10/35":"Kṛṣṇa’s Favourite Seasons",
    "bg/10/36":"Strength, Splendour and Victory",
    "bg/10/37":"Four Great Names",
    "bg/10/38":"Doing Right, Quiet Time and Wisdom",
    "bg/10/39":"The Seed of Everything",
    "bg/10/40":"Just a Sample",
    "bg/10/41":"The Wow Detector",
    "bg/10/42":"One Little Part Holds Everything",
    "bg/11/1":"The Fog Lifts",
    "bg/11/2":"Lotus Eyes",
    "bg/11/3":"The Proof Request",
    "bg/11/4":"“Only If You Think I’m Ready”",
    "bg/11/5":"A Thousand Colours",
    "bg/11/6":"Never Seen Before",
    "bg/11/7":"Everything in One Place",
    "bg/11/8":"The Gift of Divine Eyes",
    "bg/11/9":"And Then He Showed It",
    "bg/11/10-11":"Dressed in Wonder",
    "bg/11/12":"A Thousand Suns at Once",
    "bg/11/13":"Planets of Gold and Jewels",
    "bg/11/14":"Goosebumps and Folded Hands",
    "bg/11/15":"From the Serpent Bed to Brahmā’s Lotus",
    "bg/11/16":"No Edges Anywhere",
    "bg/11/17":"Crowns of Light",
    "bg/11/18":"“This Is What I Believe”",
    "bg/11/19":"The Sun and Moon Are His Eyes",
    "bg/11/20":"Filling Every Direction",
    "bg/11/21":"“Svasti! May All Be Well!”",
    "bg/11/22":"Everyone Is Watching in Wonder",
    "bg/11/23":"Honest About Feelings",
    "bg/11/24":"Getting Steady Again",
    "bg/11/25":"“Please Be Kind to Me”",
    "bg/11/26-27":"Kṛṣṇa Knows How the Story Ends",
    "bg/11/28":"Every River Reaches the Ocean",
    "bg/11/29":"Stop and Think, Little Moth!",
    "bg/11/30":"Light That Reaches Everywhere",
    "bg/11/31":"“Please Tell Me Who You Are”",
    "bg/11/32":"“I Am Time”",
    "bg/11/33":"Kṛṣṇa’s Helper",
    "bg/11/34":"“Don’t Worry, Do Your Part”",
    "bg/11/35":"Bowing Again and Again",
    "bg/11/36":"The Whole World Rejoices",
    "bg/11/37":"Why Even Brahmā Bows",
    "bg/11/38":"The Knower and the Known",
    "bg/11/39":"A Thousand Bows",
    "bg/11/40":"Bows From Every Side",
    "bg/11/41-42":"“I’m Sorry, My Dear Friend”",
    "bg/11/43":"Father of All, First Teacher",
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
    "bg/11/54":"Know, See and Come Close",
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
    "bg/13/1-2":"The Spacesuit and the Astronaut",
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
    "bg/13/21":"Two Friendly Birds",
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
    "bg/13/35":"Eyes of Knowledge",
    "bg/14/1":"The Best Knowledge, Again",
    "bg/14/2":"Still You, Forever",
    "bg/14/3":"Who Puts Life in Nature?",
    "bg/14/4":"Father of Every Creature",
    "bg/14/5":"Three Coloured Spotlights",
    "bg/14/6":"The Clear White Light",
    "bg/14/7":"The Red Light: One More Level",
    "bg/14/8":"The Dark-Blue Light: Low Battery",
    "bg/14/9":"What Each Light Pulls Toward",
    "bg/14/10":"The Lights Keep Switching",
    "bg/14/11":"Every Gate Lit Up",
    "bg/14/12":"The Never-Full Basket",
    "bg/14/13":"Switching On the Lamp",
    "bg/14/14":"The White Light Points Upward",
    "bg/14/15":"Choose Good Company",
    "bg/14/16":"What Kind of Fruit?",
    "bg/14/17":"Three Factories",
    "bg/14/18":"The Kṛṣṇa Balloon",
    "bg/14/19":"Seeing Behind the Stage",
    "bg/14/20":"Nectar, Even Now",
    "bg/14/21":"Three Sharp Questions",
    "bg/14/22-25":"Steady Through Every Light",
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
    "bg/15/14":"The Fire in Your Tummy",
    "bg/15/15":"The Helper in Your Heart",
    "bg/15/16":"Changing Here, Never-Changing There",
    "bg/15/17":"The One Who Holds Everyone",
    "bg/15/18":"Puruṣottama, the Very Best",
    "bg/15/19":"Know Him, Love Him",
    "bg/15/20":"The Most Secret Treasure",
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
    "bg/16/24":"Kṛṣṇa’s Book Is My Guide",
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
    "bg/17/28":"Faith Is the Glue",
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
    "bg/18/78":"Wherever Kṛṣṇa Is",
    "sb/1/1/1":"The Cause of All Causes",
    "sb/1/1/2":"Religion Without Cheating",
    "sb/1/1/3":"Ripe Fruit of the Wish Tree",
    "sb/1/1/4":"A Thousand-Year Gift",
    "sb/1/1/5":"Morning Questions",
    "sb/1/1/6":"The Spotless Teacher",
    "sb/1/1/7":"The Teacher Who Knew Them All",
    "sb/1/1/8":"The Student Teachers Trust",
    "sb/1/1/9":"The Question for Everyone",
    "sb/1/1/10":"Seeing the Age, Wanting to Help",
    "sb/1/1/11":"Finding the Essence",
    "sb/1/1/12":"The Protector of Devotees",
    "sb/1/1/13":"Two Conditions for Hearing",
    "sb/1/1/14":"Stronger Than Fear Itself",
    "sb/1/1/15":"The River and the Saint",
    "sb/1/1/16":"The Cure for Quarrels",
    "sb/1/1/17":"The God Who Is Never Idle",
    "sb/1/1/18":"Auspicious Adventures",
    "sb/1/1/19":"Never Tired of Hearing",
    "sb/1/1/20":"God in Disguise",
    "sb/1/1/21":"The Method for Our Age",
    "sb/1/1/22":"Captain for the Crossing",
    "sb/1/1/23":"The Protector of Dharma",
    "sb/3/3/1":"The Son Who Ended the Worry","sb/3/3/2":"The Student Who Heard It Once","sb/3/3/3":"The Letter Kṛṣṇa Answered","sb/3/3/4":"The Bull-Taming Challenge","sb/3/3/5":"The Flower Tree From Heaven","sb/3/3/6":"The Company You Keep","sb/3/3/7":"The Friend of Everyone in Trouble","sb/3/3/8":"Everyone Gets the Whole Kṛṣṇa","sb/3/3/9":"A Family Just Like Him","sb/3/3/10":"Kṛṣṇa Lets His Friends Win","sb/3/3/11":"The Protector’s Long List","sb/3/3/12":"When Cousins Quarrel","sb/3/3/13":"Bad Advice, Big Trouble","sb/3/3/14":"The Earth’s Heavy Backpack","sb/3/3/15":"Helpers in Kṛṣṇa’s Plan","sb/3/3/16":"The Honest King’s Crown","sb/3/3/17":"Kṛṣṇa With Baby Parīkṣit","sb/3/3/18":"The King Who Followed Kṛṣṇa","sb/3/3/19":"Kṛṣṇa Follows the Rules","sb/3/3/20":"Kṛṣṇa’s Sweet Smile","sb/3/3/21":"Kṛṣṇa Makes Everyone Happy","sb/3/3/22":"A Time for Everything","sb/3/3/23":"Knowing Kṛṣṇa by Serving","sb/3/3/24":"When Jokes Go Too Far","sb/3/3/25":"A Trip to a Holy Place","sb/3/3/26":"Thank You, Everyone!","sb/3/3/27":"Gifts for the Teachers","sb/3/3/28":"Prasāda and a Big Bow"
  };
  const defs={},loading={};
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const pad=n=>String(n).padStart(2,"0");
  const label=key=>{const p=key.split("/");if(p[0]==="sb")return "SB "+p.slice(1).map(pad).join(".");const [,c,v]=p;return "BG "+pad(c)+"."+v.split("-").map(pad).join("–")};
  const file=key=>{const p=key.split("/");if(p[0]==="sb")return BASE+"sb/"+pad(p[1])+"/"+pad(p[2])+"/"+p[3]+".js?v="+VER;const [,c,v]=p;return BASE+"bg/"+pad(c)+"/"+v+".js?v="+VER};
  const order=Object.keys(DONE);
  const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k)||"null");return v==null||typeof v!=="object"?d:v}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
  const G={vault:"pie108.cl.vault",closed:"pie108.cl.closed",puppy:"pie108.cl.puppy"};
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const perm=(n,off=1)=>{const m=[5,7,3,11,13,1].find(x=>gcd(x,n)===1&&(n<3||x%n!==1));return [...Array(n).keys()].map(i=>(i*(m||1)+off)%n)};
  const match=(key,id)=>id===PERSONA&&Object.prototype.hasOwnProperty.call(DONE,key);
  const chip=(key,id)=>match(key,id)?'<span class="chip ok">🧭 '+esc(DONE[key])+' · Explore now</span>':"";
  const html=(key,id)=>match(key,id)?'<section id="pie-curious" class="pie-cl" data-cl-key="'+esc(key)+'" aria-labelledby="pie-cl-title" lang="en"><p class="cl-load" role="status">Opening the Curious Learners lesson…</p></section>':"";
  function define(key,spec){defs[key]=spec}
  function load(key){
    if(defs[key])return Promise.resolve(defs[key]);
    if(loading[key])return loading[key];
    return loading[key]=new Promise((res,rej)=>{const s=document.createElement("script");s.src=file(key);s.async=true;
      s.onload=()=>defs[key]?res(defs[key]):rej(new Error("missing"));s.onerror=()=>{delete loading[key];rej(new Error("load"))};document.head.appendChild(s)});
  }
  /* week helpers for the Mind-Puppy tracker (Monday to Sunday, local time) */
  const dstr=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
  const weekDays=()=>{const t=new Date();const m=new Date(t);m.setDate(t.getDate()-((t.getDay()+6)%7));return [...Array(7).keys()].map(i=>{const d=new Date(m);d.setDate(m.getDate()+i);return d})};
  const DAYN=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

  function render(root,s){
    const key=s.key,LK="pie108.cl."+key.split("/").slice(1).join(".");
    const st=Object.assign({facts:{},words:{},duel:{},mission:{},bp:{}},store.get(LK,{}));
    ["facts","words","duel","mission","bp"].forEach(k=>{if(!st[k]||typeof st[k]!=="object")st[k]={}});
    const save=()=>store.set(LK,st);
    const q=sel=>root.querySelector(sel),qa=sel=>[...root.querySelectorAll(sel)];
    const bo=order.filter(k=>k.split("/")[0]===key.split("/")[0]),idx=bo.indexOf(key),prev=bo[idx-1],next=bo[idx+1];
    const anc=t=>t?'<p class="cl-anchor"><b>Verse anchor:</b> '+t+'</p>':"";
    const sec=(id,letter,word,title,sub)=>'<div class="cl-sechead" id="cl-'+id+'"><span class="cl-letter" aria-hidden="true">'+letter+'</span><div><div class="cl-kicker">'+word+'</div><h3>'+title+'</h3>'+(sub?'<p class="cl-sub">'+sub+'</p>':"")+'</div></div>';
    const b=s.briefing;
    /* ---------- markup ---------- */
    let h='<header class="cl-hero"><div class="cl-tag">'+esc(label(key))+' · Persona 02 · Curious Learners · Ages 8–11 · C-A-R</div>'+
      '<h2 id="pie-cl-title">'+s.title+'</h2><p class="cl-hook"><span aria-hidden="true">❓</span> '+s.hook+'</p>'+
      '<dl class="cl-brief"><div><dt>Speaker</dt><dd>'+b.speaker+'</dd></div><div><dt>Listener</dt><dd>'+b.listener+'</dd></div><div><dt>Place</dt><dd>'+b.place+'</dd></div><div><dt>Mood</dt><dd>'+b.mood+'</dd></div></dl>'+
      '<p class="cl-scene">'+b.scene+'</p>'+
      '<nav class="cl-jump" aria-label="Lesson parts"><button type="button" data-cl-jump="c">C · Curiosity</button><button type="button" data-cl-jump="a">A · Application</button><button type="button" data-cl-jump="r">R · Record</button></nav></header>';
    /* C — Curiosity */
    h+='<section class="cl-part" aria-labelledby="cl-c-h">'+sec("c","C","Curiosity","<span id=\"cl-c-h\">Collect the facts</span>","Predict first, then unlock the fact. Every fact goes into your Fact Vault.");
    h+='<div class="cl-vaultbar"><span>🗄️ Fact Vault</span><b data-cl-vault></b></div><div class="cl-facts">'+s.facts.map((f,i)=>
      '<article class="cl-fact" data-cl-fact="'+i+'"><div class="cl-fq"><span class="cl-num">'+pad(i+1)+'</span> '+f.q+'</div><div class="cl-fopts" role="group" aria-label="Your prediction">'+
      perm(f.opts.length,i+1).map(o=>'<button type="button" class="cl-opt" data-cl-pick="'+o+'">'+f.opts[o]+'</button>').join("")+'</div>'+
      '<div class="cl-freveal" data-cl-reveal hidden><p class="cl-fverdict" data-cl-verdict></p><p>'+f.fact+'</p><span class="cl-src">Source: '+f.src+'</span></div></article>').join("")+'</div>';
    h+='<div class="cl-sub2"><h4>🔤 Word Builder</h4><p class="cl-sub">Build each Sanskrit word from the verse by tapping its sound pieces in order. The meanings come from Vedabase’s word-for-word list.</p><div class="cl-words">'+
      s.words.map((w,i)=>{const tiles=w.tiles.concat(w.extra||[]);return '<div class="cl-word" data-cl-word="'+i+'"><p class="cl-clue"><b>Clue:</b> '+w.clue+'</p><div class="cl-slots" aria-live="polite">'+w.tiles.map(()=>'<span class="cl-slot">?</span>').join("")+'</div>'+
        '<div class="cl-tiles" role="group" aria-label="Sound pieces">'+perm(tiles.length,i+2).map(t=>'<button type="button" class="cl-tile" data-cl-tile="'+t+'" lang="sa">'+tiles[t]+'</button>').join("")+'</div>'+
        '<p class="cl-wmsg" data-cl-wmsg role="status"></p><button type="button" class="cl-btn cl-ghost cl-small" data-cl-wreset>Start this word again</button></div>'}).join("")+'</div></div>';
    h+='<aside class="cl-decoder" aria-label="What Śrīla Prabhupāda explains"><h4>'+(s.purport.head||"📜 Purport Decoder · what Śrīla Prabhupāda explains")+'</h4><p>'+s.purport.intro+'</p><ol>'+s.purport.points.map(p=>'<li>'+p+'</li>').join("")+'</ol><small>A simple retelling of the purport, not a quotation. <a href="'+s.source+'" target="_blank" rel="noopener">Read the full purport on Vedabase ↗</a></small></aside>';
    h+=anc(s.anchors.c)+'</section>';
    /* A — Application */
    const D=s.battle||Object.assign({type:"duel"},s.duel),BT={duel:["Logic Duel","Reasons found"],detective:["Detective Case","Cases solved"],chain:["Cause and Effect Chain","Chains built"]}[D.type]||["Logic Battle","Steps done"];
    h+='<section class="cl-part" aria-labelledby="cl-a-h">'+sec("a","A","Application · Logic Battle",'<span id="cl-a-h">'+D.title+'</span>',D.intro)+
      '<div class="cl-duel cl-bt-'+esc(D.type)+'" data-cl-duel><div class="cl-level" role="group" aria-label="Choose your level"><button type="button" data-cl-lvl="1">Level 1 · ages 8–9</button><button type="button" data-cl-lvl="2">Level 2 · ages 10–11</button></div>'+
      '<div class="cl-meter"><span>'+BT[1]+'</span><b data-cl-dcount></b><progress data-cl-dprog max="1" value="0" aria-label="'+BT[1]+'"></progress></div>'+
      '<div class="cl-claim" data-cl-claimbox><p class="cl-round" data-cl-round></p><div data-cl-stage></div></div>'+
      '<p class="cl-fb" data-cl-dfb role="status"></p><p class="cl-done" data-cl-ddone role="status" hidden>'+D.done+'</p><button type="button" class="cl-btn cl-ghost cl-small" data-cl-dreset>Play again</button></div>'+anc(s.anchors.a);
    const M=s.mission;
    h+='<div class="cl-sub2 cl-mission"><h4>🗺️ '+M.title+'</h4><p>'+M.intro+'</p><fieldset><legend>Choose one mission for this week</legend>'+
      M.options.map((o,i)=>'<label><input type="radio" name="cl-mis-'+esc(key)+'" value="'+i+'" data-cl-mis> '+o+'</label>').join("")+'</fieldset>'+
      '<label class="cl-when">When will you do it? <input type="text" maxlength="80" data-cl-when placeholder="For example: Tuesday at lunch break"></label>'+
      '<label class="cl-check"><input type="checkbox" data-cl-misdone> I did my mission</label><p class="cl-fb" data-cl-mfb role="status"></p></div></section>';
    /* R — Record */
    const P=s.puppy;
    h+='<section class="cl-part" aria-labelledby="cl-r-h">'+sec("r","R","Record",'<span id="cl-r-h">Track your progress</span>',"Train your mind, map the verse and see how far you have come.");
    h+='<div class="cl-puppy" data-cl-puppy><h4>🐶 Mind-Puppy Challenge · 3 minutes</h4><p>Your mind is like a puppy: it runs off, and you gently bring it back. Each time you bring it back, your focus gets stronger. '+P.link+'</p>'+
      '<p class="cl-focus"><b>Today’s focus word:</b> <span lang="sa">'+P.focus+'</span>, '+P.focusMeans+'</p>'+
      '<ol class="cl-stages">'+[["0:00","Settle","Sit tall and still. Notice three sounds around you."],["0:30","Breathe","Take slow, comfortable breaths and count five of them. Never hold your breath."],["1:15","Sound","Softly chant: Hare Kṛṣṇa Hare Kṛṣṇa Kṛṣṇa Kṛṣṇa Hare Hare / Hare Rāma Hare Rāma Rāma Rāma Hare Hare. Listen to each word."],["2:30","Check in","Think of the focus word for a moment. How does your mind feel now?"]].map((x,i)=>'<li data-cl-step="'+i+'"><b>'+x[0]+' · '+x[1]+'</b> '+x[2]+'</li>').join("")+'</ol>'+
      '<div class="cl-timer"><span class="cl-clock" data-cl-clock aria-live="off">3:00</span><button type="button" class="cl-btn" data-cl-start>▶ Start</button><button type="button" class="cl-btn cl-ghost" data-cl-stop disabled>■ Stop</button></div>'+
      '<button type="button" class="cl-btn cl-pup" data-cl-pup disabled>🐶 My puppy ran off, and I brought it back</button><p class="cl-fb" data-cl-pfb role="status"></p>'+
      '<div class="cl-week" role="group" aria-label="This week’s Mind-Puppy days"></div><button type="button" class="cl-btn cl-ghost cl-small" data-cl-today>✔ I did my 3 minutes today</button>'+
      '<p class="cl-small2">Join in only if you want to, sitting with a trusted grown-up nearby. Stop any time.</p></div>';
    const B=s.blueprint,labels=B.slots.map(x=>x.a).concat(B.extra||[]);
    h+='<div class="cl-bp" data-cl-bp><h4>🧩 Cosmic Blueprint Puzzle</h4><p>'+B.intro+'</p><p class="cl-small2">Tap a label, then tap the box where it belongs.</p>'+
      '<div class="cl-labels" role="group" aria-label="Labels">'+perm(labels.length,3).map(l=>'<button type="button" class="cl-label" data-cl-label="'+l+'">'+labels[l]+'</button>').join("")+'</div>'+
      '<div class="cl-grid">'+B.slots.map((x,i)=>'<button type="button" class="cl-box" data-cl-box="'+i+'"><span class="cl-bq">'+x.q+'</span><span class="cl-ba" data-cl-ba>Tap to place a label</span><span class="cl-bsrc">'+x.src+'</span></button>').join("")+'</div>'+
      '<p class="cl-fb" data-cl-bfb role="status"></p><p class="cl-done" data-cl-bdone role="status" hidden>'+B.done+'</p>'+
      '<div class="cl-row"><button type="button" class="cl-btn cl-ghost cl-small" data-cl-bprint>🖨️ Print the blueprint worksheet</button><button type="button" class="cl-btn cl-ghost cl-small" data-cl-breset>Clear the blueprint</button></div></div>';
    h+='<div class="cl-log"><h4>📈 My Progress Log</h4><div class="cl-stats">'+
      '<div><b data-cl-s1></b><span>facts collected in this lesson</span></div><div><b data-cl-s2></b><span>facts in your whole Fact Vault</span></div><div><b data-cl-s3></b><span>Mind-Puppy days this week</span></div><div><b data-cl-s4></b><span>lessons fully explored</span></div></div>'+
      '<ul class="cl-checklist"><li data-cl-c1>Collect every fact</li><li data-cl-c2>Build every word</li><li data-cl-c3>Finish the Logic Battle</li><li data-cl-c4>Complete the blueprint</li><li data-cl-c5>Choose a Field Mission</li></ul>'+
      '<p class="cl-done" data-cl-closed role="status" hidden>🏅 '+s.badge+'</p>'+
      '<div class="cl-nav">'+(prev?'<button type="button" class="cl-btn cl-ghost" data-cl-go="'+prev+'">◀ '+esc(label(prev))+'</button>':'')+(next?'<button type="button" class="cl-btn cl-ghost" data-cl-go="'+next+'">'+esc(label(next))+' ▶</button>':(key==="bg/18/78"?'<small>🎉 You reached the end of the Bhagavad-gītā! Well done, Curious Learner.</small>':'<small>More Curious Learners lessons are on the way.</small>'))+'</div></div>';
    h+=anc(s.anchors.r)+'</section>';
    h+='<footer class="cl-note"><h3>For parents &amp; teachers</h3>'+s.note.paras.map(p=>'<p>'+p+'</p>').join("")+'<p><a href="'+s.source+'" target="_blank" rel="noopener">Read the original verse, word meanings, translation and purport on Vedabase ↗</a></p><small>No microphone, account or AI service is needed. Progress stays in this browser when storage is available.</small></footer>';
    root.innerHTML=h;

    /* ---------- jump nav ---------- */
    qa("[data-cl-jump]").forEach(b=>b.onclick=()=>{const t=q("#cl-"+b.dataset.clJump);if(t&&t.scrollIntoView)t.scrollIntoView({behavior:"smooth",block:"start"})});
    qa("[data-cl-go]").forEach(b=>b.onclick=()=>{const gp=b.dataset.clGo.split("/");if(typeof setVerse==="function")setVerse(gp[0],gp.slice(1),true);else location.hash=gp.join("-")});

    /* ---------- progress ---------- */
    function progress(){
      const nf=s.facts.filter((_,i)=>st.facts[i]!=null).length;
      const vault=store.get(G.vault,{});vault[key]=nf;store.set(G.vault,vault);
      const total=Object.values(vault).reduce((a,b)=>a+(+b||0),0);
      const pd=store.get(G.puppy,{days:[]}),days=Array.isArray(pd.days)?pd.days:[],wk=weekDays().map(dstr),pw=wk.filter(d=>days.includes(d)).length;
      const c1=nf===s.facts.length,c2=s.words.every((_,i)=>st.words[i]),c3=!!st.duel.done,c4=s.blueprint.slots.every((_,i)=>st.bp[i]!=null),c5=st.mission.pick!=null;
      q("[data-cl-vault]").textContent=nf+" of "+s.facts.length+" facts in this lesson";
      q("[data-cl-s1]").textContent=nf+"/"+s.facts.length;q("[data-cl-s2]").textContent=total;q("[data-cl-s3]").textContent=pw+"/7";
      [c1,c2,c3,c4,c5].forEach((v,i)=>q("[data-cl-c"+(i+1)+"]").classList.toggle("ok",v));
      const closed=store.get(G.closed,{});
      if(c1&&c2&&c3&&c4&&c5){if(!closed[key]){closed[key]=1;store.set(G.closed,closed)}}
      q("[data-cl-closed]").hidden=!closed[key];
      q("[data-cl-s4]").textContent=Object.keys(closed).filter(k=>closed[k]).length;
      qa(".cl-week span").forEach((el,i)=>{const on=days.includes(wk[i]);el.classList.toggle("on",on);el.setAttribute("aria-label",DAYN[i]+(on?": done":": not yet"))});
    }

    /* ---------- C1: predict a fact ---------- */
    s.facts.forEach((f,i)=>{
      const card=q('[data-cl-fact="'+i+'"]'),rev=card.querySelector("[data-cl-reveal]"),ver=card.querySelector("[data-cl-verdict]"),btns=[...card.querySelectorAll("[data-cl-pick]")];
      const show=p=>{btns.forEach(b=>{const o=+b.dataset.clPick;b.disabled=true;b.classList.toggle("right",o===f.a);b.classList.toggle("mine",o===p&&o!==f.a)});
        ver.textContent=p===f.a?"🎯 You predicted it! Fact unlocked.":"💡 New fact unlocked. Now you know!";rev.hidden=false;card.classList.add("open")};
      btns.forEach(b=>b.onclick=()=>{const p=+b.dataset.clPick;st.facts[i]=p;save();show(p);progress()});
      if(st.facts[i]!=null)show(+st.facts[i]);
    });

    /* ---------- C2: word builder ---------- */
    s.words.forEach((w,i)=>{
      const box=q('[data-cl-word="'+i+'"]'),slots=[...box.querySelectorAll(".cl-slot")],tiles=[...box.querySelectorAll("[data-cl-tile]")],msg=box.querySelector("[data-cl-wmsg]");
      let n=0;
      const paint=()=>{slots.forEach((sl,k)=>{sl.textContent=k<n?w.tiles[k]:"?";sl.classList.toggle("on",k<n)});
        const used=new Set([...Array(n).keys()]);tiles.forEach(t=>{const ti=+t.dataset.clTile;t.disabled=used.has(ti)||n===w.tiles.length});
        if(n===w.tiles.length){msg.innerHTML='✅ <b lang="sa">'+w.word+'</b> means “'+w.means+'”.';box.classList.add("ok")}else box.classList.remove("ok")};
      tiles.forEach(t=>t.onclick=()=>{const ti=+t.dataset.clTile;if(ti===n){n++;if(n===w.tiles.length){st.words[i]=1;save();progress()}msg.textContent=n<w.tiles.length?"Good! Next piece?":"";paint()}
        else msg.textContent=ti<w.tiles.length?"That piece comes later. Which sound comes next?":"That piece is not part of this word. Try another.";});
      box.querySelector("[data-cl-wreset]").onclick=()=>{n=0;st.words[i]=0;save();msg.textContent="";paint();progress()};
      if(st.words[i])n=w.tiles.length;paint();
    });

    /* ---------- A1: logic battle (duel · detective · chain) ---------- */
    (function(){
      let lvl=st.duel.lvl===2?2:1,r=0,found=0,phase=0,link=0;
      const items=()=>(D.rounds||D.cases||D.chains||[]).filter(x=>lvl===2||x.lvl===1);
      const fb=q("[data-cl-dfb]"),stage=q("[data-cl-stage]");
      const opts=(arr,seed,attr)=>perm(arr.length,seed).map(k=>'<button type="button" class="cl-btn cl-ghost cl-reason" '+attr+'="'+k+'">'+arr[k].t+'</button>').join("");
      const explainBox=(txt,src)=>'<div class="cl-explain"><p>'+txt+'</p>'+(src?'<span class="cl-src">Evidence: '+src+'</span>':'')+'<button type="button" class="cl-btn" data-cl-next>Next ▶</button></div>';
      function paint(){
        const R=items(),n=R.length;qa("[data-cl-lvl]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.clLvl===lvl?"true":"false"));
        q("[data-cl-dcount]").textContent=found+" of "+n;const pr=q("[data-cl-dprog]");pr.max=n;pr.value=found;
        const over=r>=n;q("[data-cl-claimbox]").hidden=over;q("[data-cl-ddone]").hidden=!over;if(over){stage.innerHTML="";return}
        const x=R[r];q("[data-cl-round]").textContent={duel:"Claim",detective:"Case",chain:"Chain"}[D.type]+" "+(r+1)+" of "+n;
        let h="";
        if(D.type==="duel"){
          h='<p class="cl-claimtext" tabindex="-1">“'+x.claim+'”</p>';
          if(phase===0)h+='<div class="cl-vbtns"><button type="button" class="cl-btn" data-cl-v="1">✅ True</button><button type="button" class="cl-btn" data-cl-v="0">❌ False</button></div>';
          if(phase===1)h+='<div class="cl-why"><p><b>Now pick the best reason:</b></p>'+opts(x.why,r+1,"data-cl-reason")+'</div>';
          if(phase===2)h+=explainBox(x.explain,x.src);
        }else if(D.type==="detective"){
          h='<p class="cl-case"><span aria-hidden="true">🔎</span> '+x.case+'</p><p class="cl-claimtext" tabindex="-1">'+x.ask+'</p>';
          h+=phase<2?'<div class="cl-why">'+opts(x.opts,r+2,"data-cl-reason")+'</div>':explainBox("🧩 Clue: "+x.clue,x.src);
        }else{
          const done=x.links.slice(0,link).map(l=>l.opts.find(o=>o.ok).t);
          h='<ol class="cl-chain"><li class="cl-start">'+x.start+'</li>'+done.map(t=>'<li>'+t+'</li>').join("")+(phase<2?'<li class="cl-next" aria-label="Next link">?</li>':'')+'</ol>';
          h+=phase<2?'<p class="cl-claimtext" tabindex="-1">What happens next?</p><div class="cl-why">'+opts(x.links[link].opts,r+link+1,"data-cl-reason")+'</div>':explainBox(x.end,x.src);
        }
        stage.innerHTML=h;
        stage.querySelectorAll("[data-cl-v]").forEach(bt=>bt.onclick=()=>{const v=bt.dataset.clV==="1";
          if(v!==x.verdict){fb.textContent="Not quite. Read the claim again: is it really "+(v?"true":"false")+"? Try the other answer.";return}
          if(lvl===2){phase=1;fb.textContent="Correct! Now prove it with a reason."}else{found++;phase=2;fb.textContent="Correct!"}paint()});
        stage.querySelectorAll("[data-cl-reason]").forEach(bt=>bt.onclick=()=>{
          const pool=D.type==="duel"?x.why:D.type==="detective"?x.opts:x.links[link].opts,o=pool[+bt.dataset.clReason];
          if(!o.ok){fb.textContent=o.msg||"That doesn’t hold up. Check the evidence and try another.";bt.disabled=true;return}
          if(D.type==="chain"){link++;if(link<x.links.length){fb.textContent="🔗 Linked! What comes after that?";paint();return}}
          found++;phase=2;fb.textContent={duel:"🧠 Strong reasoning!",detective:"🕵️ Case solved!",chain:"🔗 Chain complete!"}[D.type];paint()});
        const nx=stage.querySelector("[data-cl-next]");if(nx)nx.onclick=()=>{r++;phase=0;link=0;fb.textContent="";if(r>=items().length){st.duel.done=1;st.duel.lvl=lvl;save();progress()}paint();const c=stage.querySelector(".cl-claimtext");if(c&&c.focus)c.focus()};
      }
      qa("[data-cl-lvl]").forEach(bt=>bt.onclick=()=>{lvl=+bt.dataset.clLvl;r=0;found=0;phase=0;link=0;fb.textContent="Level "+lvl+" chosen. Here is the first one.";paint()});
      q("[data-cl-dreset]").onclick=()=>{r=0;found=0;phase=0;link=0;fb.textContent="";paint()};
      if(st.duel.done){r=items().length;found=r}
      paint();
    })();

    /* ---------- A2: field mission ---------- */
    (function(){
      const radios=qa("[data-cl-mis]"),when=q("[data-cl-when]"),done=q("[data-cl-misdone]"),fb=q("[data-cl-mfb]");
      if(st.mission.pick!=null&&radios[st.mission.pick])radios[st.mission.pick].checked=true;
      when.value=typeof st.mission.when==="string"?st.mission.when:"";done.checked=!!st.mission.done;
      radios.forEach(r=>r.onchange=()=>{st.mission.pick=+r.value;save();fb.textContent="Mission chosen. Add when you will do it.";progress()});
      when.oninput=()=>{st.mission.when=when.value.slice(0,80);save()};
      done.onchange=()=>{if(st.mission.pick==null){done.checked=false;fb.textContent="Choose a mission first.";return}st.mission.done=done.checked;save();fb.textContent=done.checked?"🎉 Mission done! You applied the verse in your own field.":""};
    })();

    /* ---------- R1: mind-puppy ---------- */
    (function(){
      const wk=weekDays();q(".cl-week").innerHTML=wk.map((d,i)=>'<span role="img">'+DAYN[i]+'</span>').join("");
      const clock=q("[data-cl-clock]"),start=q("[data-cl-start]"),stop=q("[data-cl-stop]"),pup=q("[data-cl-pup]"),fb=q("[data-cl-pfb]"),stages=qa("[data-cl-step]");
      let t=180,timer=null,returns=0;const marks=[180,150,105,30];
      const fmt=x=>Math.floor(x/60)+":"+pad(x%60);
      const mark=()=>{const pd=store.get(G.puppy,{days:[]});const days=Array.isArray(pd.days)?pd.days:[];const d=dstr(new Date());if(!days.includes(d))days.push(d);pd.days=days.slice(-60);store.set(G.puppy,pd);progress()};
      const stageOf=x=>marks.filter(m=>x<=m).length-1;
      const paint=()=>{clock.textContent=fmt(t);const sg=timer||t<180?stageOf(t):-1;stages.forEach((li,i)=>li.classList.toggle("now",i===sg))};
      const end=fin=>{clearInterval(timer);timer=null;start.disabled=false;stop.disabled=true;pup.disabled=true;
        if(fin){fb.textContent="🐶 3 minutes done! You brought your puppy back "+returns+(returns===1?" time":" times")+". Today is marked on your tracker.";mark()}else fb.textContent="Stopped. You can start again whenever you like.";t=180;paint()};
      start.onclick=()=>{if(timer)return;returns=0;t=180;start.disabled=true;stop.disabled=false;pup.disabled=false;fb.textContent="Settle in. The timer is running.";
        timer=setInterval(()=>{if(!root.isConnected){clearInterval(timer);return}t--;if(t<=0){end(true);return}paint()},1000);paint()};
      stop.onclick=()=>end(false);
      pup.onclick=()=>{returns++;fb.textContent="Good catch! Puppy back "+returns+(returns===1?" time":" times")+". Each return makes your focus stronger."};
      q("[data-cl-today]").onclick=()=>{mark();fb.textContent="✔ Today is marked on your tracker."};
      paint();
    })();

    /* ---------- R2: cosmic blueprint ---------- */
    (function(){
      const fb=q("[data-cl-bfb]"),boxes=qa("[data-cl-box]"),labs=qa("[data-cl-label]");let sel=-1;
      const paint=()=>{const used=new Set(Object.values(st.bp).map(Number));
        boxes.forEach((bx,i)=>{const a=st.bp[i];bx.querySelector("[data-cl-ba]").textContent=a!=null?labels[a]:"Tap to place a label";bx.classList.toggle("ok",a!=null);bx.disabled=a!=null});
        labs.forEach(l=>{const li=+l.dataset.clLabel;l.hidden=used.has(li);l.setAttribute("aria-pressed",li===sel?"true":"false")});
        q("[data-cl-bdone]").hidden=!B.slots.every((_,i)=>st.bp[i]!=null)};
      labs.forEach(l=>l.onclick=()=>{sel=+l.dataset.clLabel;fb.textContent="Now tap the box where “"+labels[sel]+"” belongs.";paint()});
      boxes.forEach((bx,i)=>bx.onclick=()=>{if(sel<0){fb.textContent="First tap a label, then tap this box.";return}
        if(sel===i){st.bp[i]=sel;save();sel=-1;fb.textContent="✅ That fits! "+(B.slots[i].why||"");progress()}
        else fb.textContent=sel>=B.slots.length?"That label isn’t part of this verse’s blueprint. Leave it out.":"Not this box. Read the box’s question again and try another one.";
        paint()});
      q("[data-cl-breset]").onclick=()=>{st.bp={};sel=-1;save();fb.textContent="";paint();progress()};
      q("[data-cl-bprint]").onclick=()=>{try{const f=document.createElement("iframe");f.style.cssText="position:fixed;width:0;height:0;border:0;right:0;bottom:0";f.setAttribute("aria-hidden","true");document.body.appendChild(f);
        const d=f.contentWindow.document;d.open();d.write('<!doctype html><meta charset="utf-8"><title>'+esc(label(key))+' blueprint</title><body style="font-family:system-ui,sans-serif;padding:24px;max-width:720px"><h2>🧩 '+esc(label(key))+' · '+s.title+'</h2><p>'+B.intro+'</p><table style="width:100%;border-collapse:collapse">'+
          B.slots.map((x,i)=>'<tr><td style="border:1px solid #999;padding:10px;width:45%"><b>'+x.q+'</b></td><td style="border:1px solid #999;padding:10px">'+(st.bp[i]!=null?labels[st.bp[i]]:"&nbsp;")+'</td></tr>').join("")+'</table><p style="margin-top:16px">Labels: '+labels.slice(0,B.slots.length).join(" · ")+'</p></body>');d.close();
        setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch{fb.textContent="Printing is not allowed here."}setTimeout(()=>f.remove(),2000)},150)}catch{fb.textContent="Printing is not allowed here."}};
      paint();
    })();
    progress();
  }
  function bind(root){
    if(!root)return;const key=root.dataset.clKey;
    load(key).then(s=>{if(root.isConnected)render(root,Object.assign({key},s))}).catch(()=>{if(root.isConnected)root.innerHTML='<p class="cl-load" role="status">This lesson could not load. Check your connection and refresh the page.</p>'});
  }
  return {define,bind,html,chip,match,DONE};
})();
