/* Little Explorers · Bhagavad-gītā As It Is (Category 01 · Persona 01 · NEP A, ages 3–8)
   One shared engine; each lesson lives in little/bg/CC/V.js and is loaded only when it is opened.
   Lesson files call PIE_GITA.define(key, spec). Scripture paraphrases link to Vedabase; no text is copied. */
window.PIE_GITA=(()=>{
  const PERSONA="nep-a",VER="3",BASE=(document.currentScript&&document.currentScript.src)?document.currentScript.src.replace(/bg-engine\.js.*$/,""):"little/";
  /* Built lessons, in Gita order: key -> title. Add one line per finished lesson. */
  const DONE={
    "bg/1/1":"Sañjaya’s Faraway Eyes",
    "bg/1/2":"Feelings Peek Out",
    "bg/1/3":"Teachers Share Their Light",
    "bg/1/4":"Cheer, Don’t Compare",
    "bg/1/5":"The Hero Team",
    "bg/1/6":"Brave Little Hearts",
    "bg/1/7":"Listen and Take Note",
    "bg/1/8":"One Big Family Tree",
    "bg/1/9":"Good Company",
    "bg/1/10":"The Bragging Balloon",
    "bg/1/11":"A Circle of Care",
    "bg/1/12":"Grandpa’s Lion Roar",
    "bg/1/13":"The Big Sound Surprise",
    "bg/1/14":"Krishna’s Chariot",
    "bg/1/15":"Names Full of Meaning",
    "bg/1/16-18":"Kind and True Words",
    "bg/1/19":"Safe in Krishna’s Shelter",
    "bg/1/20":"Hanumān on the Flag",
    "bg/1/21-22":"Krishna Drives for His Friend",
    "bg/1/23":"Birds of a Feather",
    "bg/1/24":"Awake with Krishna",
    "bg/1/25":"Krishna Knows My Heart",
    "bg/1/26":"So Many People to Love",
    "bg/1/27":"A Soft, Caring Heart",
    "bg/1/28":"Soft Heart, Shaky Legs",
    "bg/1/29":"Two Kinds of Shivers",
    "bg/1/30":"When My Thoughts Spin",
    "bg/1/31":"Where Real Happiness Lives",
    "bg/1/32-35":"Make Govinda Happy",
    "bg/1/36":"Gentle and Brave, like Lord Rāma",
    "bg/1/37-38":"The Greedy Fog",
    "bg/1/39":"The Family Tradition Lamp",
    "bg/1/40":"A Safe, Caring Home",
    "bg/1/41":"A Gift for the Whole Family",
    "bg/1/42":"Follow the Guide Who Knows the Way",
    "bg/1/43":"I Learn by Hearing",
    "bg/1/44":"My Inner “Stop and Think”",
    "bg/1/45":"Fair Play, Soft Heart",
    "bg/1/46":"Ready to Listen to Krishna",
    "bg/2/1":"Krishna Cares About the Real Me",
    "bg/2/2":"Krishna, Who Has Everything",
    "bg/2/3":"Uttiṣṭha! Get Up!",
    "bg/2/4":"Honouring My Elders",
    "bg/2/5":"Honest and Happy",
    "bg/2/6":"When I Don’t Know Which Way",
    "bg/2/7":"“Please Teach Me, Krishna”",
    "bg/2/8":"What Can Fix a Sad Heart?",
    "bg/2/9":"The Story Isn’t Over",
    "bg/2/10":"Krishna Smiles",
    "bg/2/11":"The Real Me Inside",
    "bg/2/12":"Always Me, Always Friends",
    "bg/2/13":"Baby, Child, Grown-up, Grandpa",
    "bg/2/14":"Like Winter and Summer",
    "bg/2/15":"Steady in Happy and Sad",
    "bg/2/16":"The Truth Seers",
    "bg/2/17":"The Tiny Spark That Fills Me Up",
    "bg/2/18":"The Light Inside My Lantern",
    "bg/2/19":"Gentle With Every Creature",
    "bg/2/20":"My Soul Has No Birthday",
    "bg/2/21":"The Right Use of Everything",
    "bg/2/22":"Changing Clothes, Same Me",
    "bg/2/23":"Fire, Water, Wind Can’t Touch My Soul",
    "bg/2/24":"Souls Are Everywhere",
    "bg/2/25":"Invisible but Real",
    "bg/2/26":"Krishna Answers Every “What If”",
    "bg/2/27":"What I Can’t Change, What I Can Do",
    "bg/2/28":"Build It Up, Pack It Away",
    "bg/2/29":"The Amazing Soul",
    "bg/2/30":"A Soul in Every Body",
    "bg/2/31":"My Own Job, Done Without Wobbling",
    "bg/2/32":"A Happy Chance to Help",
    "bg/2/33":"My Good Name",
    "bg/2/34":"Brave With My Best Friend",
    "bg/2/35":"Kindness or Fear? Honest About My Reasons",
    "bg/2/36":"Words That Should Not Be Said",
    "bg/2/37":"Win or Learn, I Try My Best",
    "bg/2/38":"I Do It for Krishna",
    "bg/2/39":"Untying the Knots",
    "bg/2/40":"Every Little Bit Counts For Ever",
    "bg/2/41":"Water the Root",
    "bg/2/42-43":"Pretty Isn’t Always Good",
    "bg/2/44":"A Still Pond, A Fixed Mind",
    "bg/2/45":"Krishna Takes Care of Me",
    "bg/2/46":"The Big Lake of Krishna’s Name",
    "bg/2/47":"I Do My Part, the Fruit Is Krishna’s",
    "bg/2/48":"Balanced Like a Yogi",
    "bg/2/49":"Don’t Hide My Treasure",
    "bg/2/50":"Every Job Becomes Art",
    "bg/2/51":"The Lotus-Feet Boat",
    "bg/2/52":"Out of the Tangled Forest",
    "bg/2/53":"My Compass Points to Krishna",
    "bg/2/54":"How Does a Steady Devotee Talk?",
    "bg/2/55":"Happy Inside, Full of Krishna",
    "bg/2/56":"Sunny Days, Stormy Days, Steady Heart",
    "bg/2/57":"Steady in the Middle of the Seesaw",
    "bg/2/58":"Wise Like a Tortoise",
    "bg/2/59":"Something Even Sweeter",
    "bg/2/60":"When My Senses Pull Hard",
    "bg/2/61":"All My Senses for Krishna, like King Ambarīṣa",
    "bg/2/62":"Break the Wanting Chain",
    "bg/2/63":"When Anger Fog Rolls In",
    "bg/2/64":"What Would Krishna Like?",
    "bg/2/65":"Happy Heart, Clear Mind",
    "bg/2/66":"The Peace Formula",
    "bg/2/67":"One Little Wind Can Blow the Boat",
    "bg/2/68":"A Little Sādhaka with Strong Helpers",
    "bg/2/69":"Wide Awake to Krishna",
    "bg/2/70":"Calm as the Ocean",
    "bg/2/71":"Turn My Wants Toward Krishna",
    "bg/2/72":"Living in Krishna’s Kingdom Now",
    "bg/3/1":"Krishna’s Helpers Are Busy Helpers",
    "bg/3/2":"One Clear Answer, Please",
    "bg/3/3":"Learn and Love: Two Paths to Krishna",
    "bg/3/4":"You Grow by Doing",
    "bg/3/5":"Never Still, So Busy for Krishna",
    "bg/3/6":"Same on the Inside and the Outside",
    "bg/3/7":"The Sincere Sweeper",
    "bg/3/8":"My Daily Duties",
    "bg/3/9":"Work as a Gift for Lord Viṣṇu",
    "bg/3/10":"The Happy Kīrtana Gift",
    "bg/3/11":"Krishna’s Helpers and Me",
    "bg/3/12":"Offer It Back with Thanks",
    "bg/3/13":"Krishna’s Plate Comes First",
    "bg/3/14":"The Wheel of Rain and Grain",
    "bg/3/15":"Krishna’s Own Instructions",
    "bg/3/16":"My Precious Human Life",
    "bg/3/17":"Happy From the Inside",
    "bg/3/18":"Under Krishna’s Umbrella",
    "bg/3/19":"Krishna’s Happy Messenger",
    "bg/3/20":"Little Ones Are Watching",
    "bg/3/21":"In the Footsteps of Great Devotees",
    "bg/3/22":"Krishna Has Everything, Yet He Helps",
    "bg/3/23":"Wide Awake and Careful",
    "bg/3/24":"Follow Krishna, Don’t Copy His Powers",
    "bg/3/25":"Same Outside, Different Inside",
    "bg/3/26":"Gentle Invitations, Not Bossy Words",
    "bg/3/27":"“I Did It ALL By Myself!”?",
    "bg/3/28":"I Know Who I Am",
    "bg/3/29":"Quiet Practice, Kind Sharing",
    "bg/3/30":"Everything Is Krishna’s",
    "bg/3/31":"Keep Trying With Faith",
    "bg/3/32":"Happy for Others, Not Envious",
    "bg/3/33":"My Own Nature, Turned to Krishna",
    "bg/3/34":"“I Love It!” and “I Hate It!” Aren’t the Boss",
    "bg/3/35":"My Own Part in Krishna’s Band",
    "bg/3/36":"Arjuna’s Big Question",
    "bg/3/37":"Keep the Milk Sweet",
    "bg/3/38":"Polish the Heart-Mirror",
    "bg/3/39":"The Fire That’s Never Full",
    "bg/3/40":"Where Selfish Wanting Hides",
    "bg/3/41":"Start Early, Grow Straight",
    "bg/3/42":"The Ladder Inside Me",
    "bg/3/43":"Strong in Krishna: Chapter 3 Recap",
    "bg/4/1":"Krishna’s Message, Passed Along Just as It Is",
    "bg/4/2":"Mend the Golden Chain",
    "bg/4/3":"A Secret for a Best Friend",
    "bg/4/4":"Arjuna Asks for Everyone",
    "bg/4/5":"Krishna Remembers Everything",
    "bg/4/6":"Krishna Appears Like the Sun",
    "bg/4/7":"Whenever Goodness Fades, Krishna Comes",
    "bg/4/8":"Krishna Comes for His Devotees",
    "bg/4/9":"Taste the Honey Inside",
    "bg/4/10":"Step by Step to Krishna’s Love",
    "bg/4/11":"Krishna Loves Us Back",
    "bg/4/12":"Quick Bubbles or Forever Treasure?",
    "bg/4/13":"Everyone Has a Part in Krishna’s Plan",
    "bg/4/14":"The Rain Falls on Every Seed",
    "bg/4/15":"Shine Every Day, Like the Sun-god",
    "bg/4/16":"When I’m Puzzled, I Ask the Great Devotees",
    "bg/4/17":"Three Kinds of Doing",
    "bg/4/18":"Busy for Krishna, Light as a Feather",
    "bg/4/19":"The Knowledge Campfire",
    "bg/4/20":"Do My Best, Then Let Go",
    "bg/4/21":"Like a Hand Helping the Whole Body",
    "bg/4/22":"Steady Whether I Win or Lose",
    "bg/4/23":"Sugar Melting into Milk",
    "bg/4/24":"Everything Becomes Krishna’s Gift",
    "bg/4/25":"Give Straight to the Birthday Boy",
    "bg/4/26":"Good Food for My Ears",
    "bg/4/27":"Turning My Lamp Inward",
    "bg/4/28":"Many Ways of Giving, One Special Gift",
    "bg/4/29":"Give the Horses a Job",
    "bg/4/30":"The Sweet Nectar Left Over",
    "bg/4/31":"No Water, No Flowers",
    "bg/4/32":"Different Gifts, Same Goal",
    "bg/4/33":"Knowing Why Makes It Shine",
    "bg/4/34":"Bow, Ask, Serve",
    "bg/4/35":"Everyone Is Krishna’s",
    "bg/4/36":"Krishna’s Boat Carries Everyone",
    "bg/4/37":"The Bright Fire of Knowing",
    "bg/4/38":"Ripening Like a Mango",
    "bg/4/39":"Trust, Chant, and Find Peace",
    "bg/4/40":"Stuck at the Door of Maybe",
    "bg/4/41":"Snip the Doubt-Strings",
    "bg/4/42":"Stand Up Tall: Chapter 4 Recap",
    "bg/5/1":"Stop, or Do It for Krishna?",
    "bg/5/2":"Use It for Krishna",
    "bg/5/3":"A Drop of Krishna’s Ocean",
    "bg/5/4":"Find the Root, Water the Root",
    "bg/5/5":"Two Doors, One Temple",
    "bg/5/6":"Busy Hands, Happy Heart",
    "bg/5/7":"Dear to Everyone",
    "bg/5/8-9":"My Senses Are Krishna’s Helpers",
    "bg/5/10":"Like a Lotus Leaf in the Water",
    "bg/5/11":"All of Me for Krishna",
    "bg/5/12":"Peace Comes When I Give It to Krishna",
    "bg/5/13":"The City With Nine Gates",
    "bg/5/14":"Who Makes My Hair Grow?",
    "bg/5/15":"Clouds Over the Sun",
    "bg/5/16":"The Sun Comes Up Inside",
    "bg/5/17":"Every Arrow Points to Krishna",
    "bg/5/18":"Seeing Krishna’s Friend in Everyone",
    "bg/5/19":"The Balanced Heart",
    "bg/5/20":"Steady Like a Tree Trunk",
    "bg/5/21":"The Happiness Well Inside",
    "bg/5/22":"The Ice Cream That Melts",
    "bg/5/23":"Riding the Big Wave of Feelings",
    "bg/5/24":"A Lamp That Shines Inside",
    "bg/5/25":"The Best Gift to Share",
    "bg/5/26":"The Tortoise Who Thinks of Her Eggs",
    "bg/5/27-28":"Free From Fear, Anger and Grabbing",
    "bg/5/29":"Krishna, My Best Friend: Chapter 5 Recap",
    "bg/6/1":"The Real Yogī Is a Helper",
    "bg/6/2":"Two Names, One Treasure",
    "bg/6/3":"The Yoga Ladder",
    "bg/6/4":"A Heart Full of Krishna",
    "bg/6/5":"My Mind Can Be My Friend",
    "bg/6/6":"Training My Puppy-Mind",
    "bg/6/7":"Steady in Sun and Rain",
    "bg/6/8":"Knowing Krishna for Real",
    "bg/6/9":"Krishna Glasses for Everyone",
    "bg/6/10":"My Quiet Krishna Corner",
    "bg/6/11-12":"A Just-Right Seat for Krishna Time",
    "bg/6/13-14":"Sitting Tall and Unafraid",
    "bg/6/15":"The Journey to Krishna’s Glowing Home",
    "bg/6/16":"Not Too Much, Not Too Little",
    "bg/6/17":"A Balanced Day for Krishna",
    "bg/6/18":"King Ambarīṣa’s Busy-for-Krishna Day",
    "bg/6/19":"The Lamp Where No Wind Blows",
    "bg/6/20-23":"The Happiest Treasure, a Shiny Clean Mirror",
    "bg/6/24":"The Little Sparrow Who Never Gave Up",
    "bg/6/25":"Step by Step, Śanaiḥ Śanaiḥ",
    "bg/6/26":"Bring the Butterfly-Mind Back",
    "bg/6/27":"Resting at Krishna’s Lotus Feet",
    "bg/6/28":"Staying in Touch with Krishna",
    "bg/6/29":"Krishna in Every Heart",
    "bg/6/30":"Krishna Is Never Lost",
    "bg/6/31":"One Sun, Shining Everywhere",
    "bg/6/32":"Feeling with Others, Sharing Krishna",
    "bg/6/33":"Arjuna Says, “That Sounds Too Hard!”",
    "bg/6/34":"Can You Catch the Wind?",
    "bg/6/35":"Practice Makes My Mind Happy",
    "bg/6/36":"Don’t Pour Water on the Fire!",
    "bg/6/37":"What If I Wander Off the Path?",
    "bg/6/38":"The Little Cloud’s Worry",
    "bg/6/39":"Only Krishna Can Snip This Doubt",
    "bg/6/40":"Nothing Good Is Ever Lost",
    "bg/6/41":"Krishna Gives a Fresh Start",
    "bg/6/42":"A Krishna-Loving Home from the Start",
    "bg/6/43":"Krishna Keeps My Bookmark",
    "bg/6/44":"Pulled to Krishna Like a Magnet",
    "bg/6/45":"The Long Trip Home Reaches Krishna",
    "bg/6/46":"“Be a Yogī, Arjuna!”",
    "bg/6/47":"The Top of the Mountain: Chapter 6 Recap",
    "bg/7/1":"Listen, and Know Krishna Completely",
    "bg/7/2":"The Master Key That Opens Everything",
    "bg/7/3":"The Rarest Treasure: Really Knowing Krishna",
    "bg/7/4":"Krishna’s Eight Building Blocks",
    "bg/7/5":"I Am Krishna’s Higher Energy",
    "bg/7/6":"Why Do I Grow? The Soul Inside!",
    "bg/7/7":"Pearls on Krishna’s Thread",
    "bg/7/8":"Krishna Is the Taste of Water",
    "bg/7/9":"The Lovely Smell of the Earth",
    "bg/7/10":"Krishna, the Seed of Everything",
    "bg/7/11":"Strong to Protect, Not to Push",
    "bg/7/12":"Krishna Makes the Weather but Never Gets Wet",
    "bg/7/13":"The Big Costume Party",
    "bg/7/14":"Krishna Unties the Knots",
    "bg/7/15":"Four Ways to Miss Krishna, and One Way to Find Him",
    "bg/7/16":"Four Knocks on Krishna’s Door",
    "bg/7/17":"Dear to Krishna, and Krishna Dear to Me",
    "bg/7/18":"Every Visitor Is a Great Soul",
    "bg/7/19":"Vāsudeva Is Everything!",
    "bg/7/20":"Go Straight to the King",
    "bg/7/21":"Krishna Lets Me Choose",
    "bg/7/22":"Every Gift Really Comes from Krishna",
    "bg/7/23":"Feed the Tummy, Not the Ears!",
    "bg/7/24":"Krishna’s Beautiful Form Is Forever",
    "bg/7/25":"Krishna’s Magic Curtain",
    "bg/7/26":"Krishna Knows Yesterday, Today and Tomorrow",
    "bg/7/27":"Off the Like-and-Don’t-Like Seesaw",
    "bg/7/28":"Steady Steps with Devotee Friends",
    "bg/7/29":"The Soul Never Gets Old",
    "bg/7/30":"Knowing Krishna Always: Chapter 7 Recap",
    "bg/8/1":"Arjuna’s Big Questions",
    "bg/8/2":"My Swan-Mind Loves the Lotus",
    "bg/8/3":"Who Am I, Really?",
    "bg/8/4":"The Sun and Moon Are Krishna’s Eyes",
    "bg/8/5":"Practise Remembering Krishna Every Day",
    "bg/8/6":"What I Think About Most",
    "bg/8/7":"Remember Krishna and Do My Job",
    "bg/8/8":"The Caterpillar Who Thought of Butterflies",
    "bg/8/9":"Krishna Holds Up the Planets",
    "bg/8/10":"A Mind as Steady as a Mountain",
    "bg/8/11":"Little Students of the Gurukula",
    "bg/8/12":"The Doors of My Body-House",
    "bg/8/13":"Oṁ and Hare Krishna, Krishna’s Own Sound",
    "bg/8/14":"Krishna Is Easy to Reach",
    "bg/8/15":"Home to Goloka, Never to Leave",
    "bg/8/16":"The Up-and-Down Elevator",
    "bg/8/17":"Brahmā’s Super-Long Day",
    "bg/8/18":"The Universe Wakes Up and Goes to Sleep",
    "bg/8/19":"Off the Merry-Go-Round",
    "bg/8/20":"The World That Never Breaks",
    "bg/8/21":"A Visit to Goloka Vṛndāvana",
    "bg/8/22":"The Only Key Is Love",
    "bg/8/23":"Safe in Krishna’s Hands",
    "bg/8/24":"The Bright Times of Light",
    "bg/8/25":"A Trip to the Moon and Back",
    "bg/8/26":"Two Paths: Light and Dark",
    "bg/8/27":"Never Confused, Always with Krishna",
    "bg/8/28":"One Step Does It All: Chapter 8 Recap",
    "bg/9/1":"Krishna’s Most Secret Treasure",
    "bg/9/2":"The King of Knowledge Is Fun!",
    "bg/9/3":"Water the Root!",
    "bg/9/4":"Krishna’s Sunshine Is Everywhere",
    "bg/9/5":"Krishna Never Gets Tired",
    "bg/9/6":"The Wind Inside the Sky",
    "bg/9/7":"Krishna’s Big Toy Basket",
    "bg/9/8":"Mahā-Viṣṇu Breathes Out Universes",
    "bg/9/9":"Krishna the Fair Referee",
    "bg/9/10":"Nature, Krishna’s Busy Helper",
    "bg/9/11":"Not an Ordinary Boy!",
    "bg/9/12":"A Lamp Without Oil",
    "bg/9/13":"What Makes a Great Soul?",
    "bg/9/14":"Chant, Try, Bow, Serve!",
    "bg/9/15":"Many Ways of Looking at Krishna",
    "bg/9/16":"Krishna Is Every Part of the Fire Ceremony",
    "bg/9/17":"Krishna Is the Whole World’s Family",
    "bg/9/18":"Krishna, My Dearest Friend and Shelter",
    "bg/9/19":"Krishna Sends the Sun and the Rain",
    "bg/9/20":"The Real Prize of Learning",
    "bg/9/21":"The Big Ferris Wheel",
    "bg/9/22":"Krishna Carries What I Need",
    "bg/9/23":"Every Gift Reaches the Root",
    "bg/9/24":"Krishna Enjoys Every Offering",
    "bg/9/25":"Where My Heart Points, I Go",
    "bg/9/26":"A Leaf, a Flower, a Fruit, Some Water",
    "bg/9/27":"Everything I Do, For Krishna",
    "bg/9/28":"Untangled and Free",
    "bg/9/29":"Krishna Is Fair to All",
    "bg/9/30":"The Moon Still Shines",
    "bg/9/31":"Say It Loud: Krishna’s Friends Are Never Lost",
    "bg/9/32":"Everyone Is Welcome Home",
    "bg/9/33":"A Visit Here, My Home With Krishna",
    "bg/9/34":"Think, Love, Offer, Bow: Chapter 9 Recap",
    "bg/10/1":"Listen Again, Dear Friend",
    "bg/10/2":"Krishna Is the Source of Even the Wisest",
    "bg/10/3":"Krishna Never Began",
    "bg/10/4-5":"Every Good Quality Comes From Krishna",
    "bg/10/6":"The Universe’s Family Tree",
    "bg/10/7":"The More I Know, the More I Love",
    "bg/10/8":"Everything Comes From Krishna",
    "bg/10/9":"Krishna Chats Make Us Happy",
    "bg/10/10":"Krishna’s Whisper of Good Ideas",
    "bg/10/11":"Krishna’s Lamp in My Heart",
    "bg/10/12-13":"Arjuna Says, “You Are the One!”",
    "bg/10/14":"Everything You Say Is True",
    "bg/10/15":"Only Krishna Fully Knows Krishna",
    "bg/10/16":"Arjuna Asks for Everyone",
    "bg/10/17":"How Can I Always Remember You?",
    "bg/10/18":"Krishna Stories Never Get Old",
    "bg/10/19":"Greatness With No End",
    "bg/10/20":"Krishna in Every Heart, Start to Finish",
    "bg/10/21":"The Sun, the Moon and the Wind",
    "bg/10/22":"The Spark That Makes Us Alive",
    "bg/10/23":"Śiva, Kuvera, Fire and Mount Meru",
    "bg/10/24":"The Wise Teacher, the Leader and the Ocean",
    "bg/10/25":"Chanting Is the Best Offering",
    "bg/10/26":"The Banyan Tree and Nārada’s Vīṇā",
    "bg/10/27":"The White Horse, the White Elephant and the Good King",
    "bg/10/28":"The Cow That Never Runs Out of Milk",
    "bg/10/29":"Ananta, Varuṇa and the Fair Rule-Keeper",
    "bg/10/30":"Brave Little Prahlāda, the Lion and Garuḍa",
    "bg/10/31":"The Fresh Wind and Mother Gaṅgā",
    "bg/10/32":"The Best Learning and the Real Truth",
    "bg/10/33":"Krishna Is the Letter A",
    "bg/10/34":"Seven Shining Qualities",
    "bg/10/35":"Krishna Is Springtime and the Harvest",
    "bg/10/36":"Krishna Is Adventure, Strength and Victory",
    "bg/10/37":"Balarāma, Arjuna and Vyāsa",
    "bg/10/38":"Fair Play, Quiet Time and Wisdom",
    "bg/10/39":"Krishna Is the Seed of Everything",
    "bg/10/40":"Just a Few Examples, and No End",
    "bg/10/41":"Every Wow Is a Spark of Krishna",
    "bg/10/42":"One Little Part Holds Everything: Chapter 10 Recap",
    "bg/11/1":"The Fog Is Gone!",
    "bg/11/2":"O Lotus-Eyed Krishna!",
    "bg/11/3":"“Please Show Me Your Universal Form!”",
    "bg/11/4":"“Only If You Think I’m Ready”",
    "bg/11/5":"Thousands of Colourful Forms",
    "bg/11/6":"Wonders Nobody Has Seen Before",
    "bg/11/7":"The Whole World in One Place",
    "bg/11/8":"Krishna’s Gift of Special Eyes",
    "bg/11/9":"And Then Krishna Showed It!",
    "bg/11/10-11":"Garlands, Jewels and Sweet Fragrance",
    "bg/11/12":"Brighter Than a Thousand Suns",
    "bg/11/13":"Golden Planets and Jewel Planets",
    "bg/11/14":"Goosebumps and Folded Hands",
    "bg/11/15":"Brahmā on His Lotus",
    "bg/11/16":"No Beginning, No Middle, No End",
    "bg/11/17":"Too Bright to Look At",
    "bg/11/18":"Krishna, the Resting Place of Everything",
    "bg/11/19":"The Sun and Moon Are His Eyes",
    "bg/11/20":"Krishna Fills Every Direction",
    "bg/11/21":"Peace to Everyone!",
    "bg/11/22":"Everyone Watching in Wonder",
    "bg/11/23":"“I Feel It Too,” Says Arjuna",
    "bg/11/24":"Finding My Steady Again",
    "bg/11/25":"“Please Be Kind to Me, Krishna”",
    "bg/11/26-27":"Krishna Knows How the Story Ends",
    "bg/11/28":"Every River Flows to the Ocean",
    "bg/11/29":"Stop and Think, Little Moth!",
    "bg/11/30":"Krishna’s Light Reaches Everywhere",
    "bg/11/31":"“Please Tell Me Who You Are”",
    "bg/11/32":"“I Am Time”",
    "bg/11/33":"Krishna’s Little Helper",
    "bg/11/34":"“Don’t Worry, Do Your Part”",
    "bg/11/35":"Bowing Again and Again",
    "bg/11/36":"The Whole World Rejoices",
    "bg/11/37":"Even Brahmā Bows to Krishna",
    "bg/11/38":"Krishna Knows Everything",
    "bg/11/39":"A Thousand Bows!",
    "bg/11/40":"Bowing in Every Direction",
    "bg/11/41-42":"“I’m Sorry, My Dear Friend”",
    "bg/11/43":"Father of All, Teacher of All",
    "bg/11/44":"Like a Patient Father, Like a Kind Friend",
    "bg/11/45":"Glad and Wobbly at the Same Time",
    "bg/11/46":"Please Show Me Your Four-Armed Form",
    "bg/11/47":"A Happy Gift for a Friend",
    "bg/11/48":"The Key Is Loving Devotion",
    "bg/11/49":"“Don’t Be Afraid, My Friend”",
    "bg/11/50":"Back to His Beautiful Form",
    "bg/11/51":"“Now I Feel Like Me Again”",
    "bg/11/52":"Even the Demigods Long to See Him",
    "bg/11/53":"Not by Books Alone",
    "bg/11/54":"Know, See and Come Close by Love",
    "bg/11/55":"Work for Krishna, Be Kind to All: Chapter 11 Recap",
    "bg/12/1":"Arjuna’s Big Question",
    "bg/12/2":"Everything I Do, I Do for Krishna",
    "bg/12/3-4":"A Soul in Everyone",
    "bg/12/5":"The Right Post Box",
    "bg/12/6-7":"Krishna Lifts His Devotees Home",
    "bg/12/8":"Mind and Heart on Krishna",
    "bg/12/9":"Practice Makes Love Grow",
    "bg/12/10":"Helping Krishna’s Work",
    "bg/12/11":"Giving the Fruits Away",
    "bg/12/12":"Steps to Peace",
    "bg/12/13-14":"A Heart Dear to Krishna",
    "bg/12/15":"Calm Inside, Kind Outside",
    "bg/12/16":"Clean, Clever and Carefree",
    "bg/12/17":"Steady When I Win or Lose",
    "bg/12/18-19":"Hot or Cold, Praise or Blame",
    "bg/12/20":"Very, Very Dear to Krishna: Chapter 12 Recap",
    "bg/13/1-2":"My Body Is My Garden, I Am the Gardener",
    "bg/13/3":"Krishna Knows Every Garden",
    "bg/13/4":"“Now Listen Carefully”",
    "bg/13/5":"Many Wise Teachers Agree",
    "bg/13/6-7":"What My Garden Is Made Of",
    "bg/13/8-12":"The Staircase of Good Qualities",
    "bg/13/13":"The Sweet Secret Krishna Shares",
    "bg/13/14":"Krishna’s Hands Reach Everywhere",
    "bg/13/15":"Krishna Takes Care of Everyone",
    "bg/13/16":"Far Away and Very Near",
    "bg/13/17":"One Sun Over Every Town",
    "bg/13/18":"The Light of All Lights",
    "bg/13/19":"Devotees Understand It All",
    "bg/13/20":"Nature and the Soul, Always There",
    "bg/13/21":"Two Birds in One Tree",
    "bg/13/22":"Changing Costumes, Going Home",
    "bg/13/23":"My Friend Inside Who Watches Over Me",
    "bg/13/24":"Knowing Leads Home",
    "bg/13/25":"Many Ways to Find Krishna Inside",
    "bg/13/26":"Just Listen and You’ll Get There",
    "bg/13/27":"Garden Plus Gardener",
    "bg/13/28":"Seeing Three Things at Once",
    "bg/13/29":"Krishna in Everyone Keeps My Mind Kind",
    "bg/13/30":"The Body Machine and Me",
    "bg/13/31":"One Big Family of Souls",
    "bg/13/32":"The Soul Never Gets Stuck",
    "bg/13/33":"Like the Sky, Never Muddy",
    "bg/13/34":"My Soul Lights Up My Body",
    "bg/13/35":"Eyes of Knowledge: Chapter 13 Recap",
    "bg/14/1":"The Best Knowledge of All",
    "bg/14/2":"Steady Like Krishna",
    "bg/14/3":"Krishna Gives Life to Everyone",
    "bg/14/4":"Krishna Is Everyone’s Father",
    "bg/14/5":"The Three Ropes of Nature",
    "bg/14/6":"Goodness Is Bright, but Krishna Is Brighter",
    "bg/14/7":"The Wanting-More Wind",
    "bg/14/8":"Out of the Fog",
    "bg/14/9":"What Each Rope Ties Us To",
    "bg/14/10":"The Three-Way Tug-of-War",
    "bg/14/11":"Light in All My Windows",
    "bg/14/12":"The Never-Enough Palace",
    "bg/14/13":"Switching On the Lights",
    "bg/14/14":"Goodness Points Upward",
    "bg/14/15":"Choose Good Company",
    "bg/14/16":"Seeds and Fruits",
    "bg/14/17":"Three Roads, Three Results",
    "bg/14/18":"The Goodness Lift",
    "bg/14/19":"Seeing Beyond the Modes",
    "bg/14/20":"Nectar Right Now",
    "bg/14/21":"Arjuna’s Three Good Questions",
    "bg/14/22-25":"Steady Through Everything",
    "bg/14/26":"Steady Devotion Is the Way",
    "bg/14/27":"Krishna, the Source of Happiness: Chapter 14 Recap",
    "bg/15/1":"The Upside-Down Tree",
    "bg/15/2":"Branches, Twigs and Watering",
    "bg/15/3-4":"Finding the Real Root",
    "bg/15/5":"Ready for Krishna’s Kingdom",
    "bg/15/6":"Krishna’s Home Shines by Itself",
    "bg/15/7":"My Forever Part of Krishna",
    "bg/15/8":"Like the Breeze Carries Fragrance",
    "bg/15/9":"Keeping My Heart’s Water Clear",
    "bg/15/10":"Eyes That See the Driver",
    "bg/15/11":"More Than Stretching",
    "bg/15/12":"Every Light Comes From Krishna",
    "bg/15/13":"Krishna Holds the Planets",
    "bg/15/14":"Krishna Helps My Tummy",
    "bg/15/15":"Krishna in My Heart Helps Me Remember",
    "bg/15/16":"Changing Here, Never-Changing There",
    "bg/15/17":"The Greatest Person of All",
    "bg/15/18":"Puruṣottama, the Very Best Person",
    "bg/15/19":"Knowing Krishna, Loving Krishna",
    "bg/15/20":"The Most Secret Treasure: Chapter 15 Recap",
    "bg/16/1-3":"A Garden of Krishna’s Qualities",
    "bg/16/4":"Pulling Out the Weeds",
    "bg/16/5":"Don’t Worry, Krishna Says",
    "bg/16/6":"Following Krishna’s Guidance",
    "bg/16/7":"Clean Outside, Clean Inside",
    "bg/16/8":"Not by Accident!",
    "bg/16/9":"Clever Hands That Help",
    "bg/16/10":"The Bucket With a Hole",
    "bg/16/11-12":"The Friend Bird in My Tree",
    "bg/16/13-15":"“Mine, Mine, Mine!” or “All Is Krishna’s”",
    "bg/16/16":"Swimming Free From the Tangled Net",
    "bg/16/17":"For Krishna, Not for Show",
    "bg/16/18":"Krishna Lives in Every Heart",
    "bg/16/19":"Krishna Arranges Everything",
    "bg/16/20":"Krishna Hates No One",
    "bg/16/21":"Closing the Three Grumpy Gates",
    "bg/16/22":"The Happy Road Past the Gates",
    "bg/16/23":"Knowing It and Doing It",
    "bg/16/24":"Krishna’s Book Is My Guide: Chapter 16 Recap",
    "bg/17/1":"Arjuna Asks a Great Question",
    "bg/17/2":"Faith Can Grow Brighter",
    "bg/17/3":"We Become What We Trust",
    "bg/17/4":"My Love Goes to Krishna",
    "bg/17/5-6":"Krishna Lives in My Body Too",
    "bg/17/7":"Learning to Tell the Difference",
    "bg/17/8":"Strong, Healthy and Happy",
    "bg/17/9":"Calm and Thankful at Mealtime",
    "bg/17/10":"Krishna’s Plate First",
    "bg/17/11":"Offering Without Wanting a Prize",
    "bg/17/12":"Love or a Prize?",
    "bg/17/13":"A Complete Offering",
    "bg/17/14":"Good Habits for My Body",
    "bg/17/15":"Words That Are True, Kind and Helpful",
    "bg/17/16":"A Calm, Clear Pond",
    "bg/17/17":"Body, Words and Mind for Krishna",
    "bg/17/18":"Praise Fades Like a Sparkler",
    "bg/17/19":"Practices Never Hurt",
    "bg/17/20":"Giving the Best Way",
    "bg/17/21":"Giving With a Happy Heart",
    "bg/17/22":"Giving With Respect",
    "bg/17/23":"Three Special Words: Oṁ Tat Sat",
    "bg/17/24":"Begin With Oṁ",
    "bg/17/25":"Tat: All for the Journey Home",
    "bg/17/26-27":"Sat: Good Work for Krishna",
    "bg/17/28":"Faith Makes It Last: Chapter 17 Recap",
    "bg/18/1":"Arjuna’s Last Big Question",
    "bg/18/2":"For Krishna, Not for a Prize",
    "bg/18/3":"Keep the Good Things Going",
    "bg/18/4":"Krishna Gives the Final Answer",
    "bg/18/5":"Washing the Heart Clean",
    "bg/18/6":"Because It’s Right",
    "bg/18/7":"Don’t Drop Your Jobs",
    "bg/18/8":"Brave When It’s Hard",
    "bg/18/9":"Giving Up the Goodness Way",
    "bg/18/10":"The Same Happy Heart",
    "bg/18/11":"Busy Hands, Offering Hearts",
    "bg/18/12":"Seeds and Fruits",
    "bg/18/13":"Big Jobs Need Many Helpers",
    "bg/18/14":"The Five Helpers",
    "bg/18/15":"Body, Words and Thoughts",
    "bg/18/16":"I Didn’t Do It All Alone",
    "bg/18/17":"Not the Boss of Everything",
    "bg/18/18":"Know, Think, Do",
    "bg/18/19":"Sunshine, Whirlwind and Fog",
    "bg/18/20":"The Same Spark in Everyone",
    "bg/18/21":"More Than the Outside",
    "bg/18/22":"The Tiny Window",
    "bg/18/23":"Work Like the Sunrise",
    "bg/18/24":"Huffing and Puffing",
    "bg/18/25":"Stop and Think First",
    "bg/18/26":"Steady and Keen",
    "bg/18/27":"The Yo-Yo Heart",
    "bg/18/28":"Not “Later, Later”",
    "bg/18/29":"Thinking Cap and Sticky Glue",
    "bg/18/30":"The Wise Owl Knows",
    "bg/18/31":"The Mixed-Up Compass",
    "bg/18/32":"The Upside-Down Glasses",
    "bg/18/33":"The Unbreakable Rope",
    "bg/18/34":"Sticking for Krishna, Not for Me",
    "bg/18/35":"Out of the Foggy Valley",
    "bg/18/36":"Three Kinds of Happy",
    "bg/18/37":"Bitter First, Sweet Later",
    "bg/18/38":"Sweet Now, Sour Later",
    "bg/18/39":"The Pyjama Day Puzzle",
    "bg/18/40":"Even the Sky People",
    "bg/18/41":"One Body, Many Parts",
    "bg/18/42":"The Peaceful Teacher’s Gifts",
    "bg/18/43":"The Brave Protector’s Gifts",
    "bg/18/44":"Farmers, Cow-Carers and Helpers",
    "bg/18/45":"Perfect by Doing My Part",
    "bg/18/46":"My Work Is My Worship",
    "bg/18/47":"My Own Wobbly Best",
    "bg/18/48":"A Little Smoke, Still Warm",
    "bg/18/49":"It All Belongs to Krishna",
    "bg/18/50":"The Highest Step",
    "bg/18/51-53":"Calm as the Ocean",
    "bg/18/54":"Joyful, Kind to All, Loving Krishna",
    "bg/18/55":"Knowing Krishna Through Love",
    "bg/18/56":"Under Krishna’s Umbrella",
    "bg/18/57":"Holding Krishna’s Hand",
    "bg/18/58":"Over Every Hill with Krishna",
    "bg/18/59":"Krishna Knows Best",
    "bg/18/60":"Choose Krishna’s Boat",
    "bg/18/61":"Krishna, My Inside Guide",
    "bg/18/62":"Running into Krishna’s Arms",
    "bg/18/63":"Think It Over, Then Choose",
    "bg/18/64":"Krishna’s Secret for His Dear Friend",
    "bg/18/65":"Think, Love, Offer, Bow",
    "bg/18/66":"Don’t Worry, Krishna’s Got You",
    "bg/18/67":"Handle the Treasure with Care",
    "bg/18/68":"Sharing Krishna’s Words",
    "bg/18/69":"Krishna’s Dearest Helper",
    "bg/18/70":"Studying Is Worship Too",
    "bg/18/71":"Just Listening Helps!",
    "bg/18/72":"Did You Understand?",
    "bg/18/73":"Arjuna Says Yes to Krishna",
    "bg/18/74":"Goosebumps of Wonder",
    "bg/18/75":"Hearing Through My Teacher",
    "bg/18/76":"Remembering Again and Again",
    "bg/18/77":"Wonder Again and Again",
    "bg/18/78":"Wherever Krishna Is: Chapter 18 Recap",
    /* Śrīmad-Bhāgavatam lessons: lesson files in little/sb/CC/CC/V.js */
    "sb/1/1/1":"Where Everything Begins",
    "sb/1/1/2":"Krishna Comes to Listening Ears",
    "sb/1/1/3":"The Parrot’s Sweet Fruit",
    "sb/1/1/4":"The Forest of Kind Sages",
    "sb/1/1/5":"The Best Seat for Our Teacher",
    "sb/1/1/6":"Story Ears On!",
    "sb/1/1/7":"Big Things and Small Things",
    "sb/1/1/8":"The Gentle Listener",
    "sb/1/1/9":"The Very Best for Everyone",
    "sb/1/1/10":"The Sages Who Cared",
    "sb/1/1/11":"The Best Part",
    "sb/1/1/12":"Krishna Who Looks After His Friends",
    "sb/1/1/13":"Ready Ears",
    "sb/1/1/14":"The Name That Fear Runs From",
    "sb/1/1/15":"Friends Who Make Hearts Shine",
    "sb/1/1/16":"Stories That Sweep Away Grumps",
    "sb/1/1/17":"Nārada Sings, We Listen",
    "sb/1/1/18":"Stories Full of Blessings",
    "sb/1/1/19":"Sweeter Every Time",
    "sb/1/1/20":"The Boy Who Held Up a Hill",
    "sb/1/1/21":"The Song for Our Time",
    "sb/1/1/22":"The Captain We Trust",
    "sb/1/1/23":"A Safe Home for Goodness"
  };
  /* Lesson pages per chapter (Vedabase joins some verses, e.g. 1.16–18). */
  const CH=[39,71,43,42,27,42,30,28,34,40,52,16,29,24,19,19,26,76];
  const defs={},loading={},games={};
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
  const BADGES="pie108.bg.nep-a.badges";
  const badges=()=>{const b=store.get(BADGES,{});return b&&typeof b==="object"?b:{}};
  const isSB=key=>key.split("/")[0]==="sb";
  const chOf=key=>isSB(key)?0:+key.split("/")[1];
  const pad=n=>String(n).padStart(2,"0");
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  /* A fixed shuffle that is always a true reordering of 0..n-1. */
  const perm=(n,off=1)=>{const m=[5,7,3,11,1].find(x=>gcd(x,n)===1);return [...Array(n).keys()].map(i=>(i*m+off)%n)};
  const label=key=>{if(isSB(key))return "SB "+key.split("/").slice(1).join(".");const [,c,v]=key.split("/");return "BG "+pad(c)+"."+v.split("-").map(x=>pad(x)).join("–")};
  const file=key=>{if(isSB(key)){const p=key.split("/");return BASE+"sb/"+pad(p[1])+"/"+pad(p[2])+"/"+p[3]+".js?v="+VER}const [,c,v]=key.split("/");return BASE+"bg/"+pad(c)+"/"+v+".js?v="+VER};
  const order=Object.keys(DONE);
  const match=(key,id)=>id===PERSONA&&Object.prototype.hasOwnProperty.call(DONE,key);
  const chip=(key,id)=>match(key,id)?'<span class="chip ok">✨ '+esc(DONE[key])+' · Play now</span>':"";
  const html=(key,id)=>match(key,id)?'<section id="pie-gita" class="pie-gita" data-gita-key="'+esc(key)+'" aria-labelledby="pie-gita-title" lang="en"><p class="glload" role="status">Opening the Little Explorers lesson…</p></section>':"";
  function load(key){
    if(defs[key])return Promise.resolve(defs[key]);
    if(loading[key])return loading[key];
    return loading[key]=new Promise((res,rej)=>{const s=document.createElement("script");s.src=file(key);s.async=true;
      s.onload=()=>defs[key]?res(defs[key]):rej(new Error("missing"));s.onerror=()=>{delete loading[key];rej(new Error("load"))};document.head.appendChild(s)});
  }
  function define(key,spec){defs[key]=spec}
  function game(type,impl){games[type]=impl}
  /* ---------- shared blocks ---------- */
  function sbJourney(key){
    const b=badges(),p=key.split("/"),same=order.filter(k=>isSB(k)),mine=same.filter(k=>b[k]).length;
    const idx=same.indexOf(key),prev=same[idx-1],next=same[idx+1];
    return '<nav class="gljourney" aria-label="Bhāgavatam journey map"><b>🗺️ My Bhāgavatam Journey</b> <small>Canto '+p[1]+', Chapter '+p[2]+' · '+label(key)+' · Bhāgavatam badges earned: <span data-gl-count>'+mine+'</span></small><div class="glnav">'+
      (prev?'<button type="button" class="l33btn l33ghost" data-gl-go="'+prev+'">◀ '+esc(label(prev))+'</button>':"")+
      (next?'<button type="button" class="l33btn l33ghost" data-gl-go="'+next+'">'+esc(label(next))+' ▶</button>':'<small>More Bhāgavatam lessons are on the way.</small>')+'</div></nav>';
  }
  function journey(key){
    if(isSB(key))return sbJourney(key);
    const b=badges(),c=chOf(key),mine=Object.keys(b).filter(k=>b[k]&&!isSB(k)).length;
    const stamp=n=>Object.keys(b).filter(k=>b[k]&&chOf(k)===n).length>=CH[n-1];
    const bgo=order.filter(k=>!isSB(k)),idx=bgo.indexOf(key),prev=bgo[idx-1],next=bgo[idx+1];
    return '<nav class="gljourney" aria-label="Gita journey map"><b>🗺️ My Gita Journey</b> <small>Chapter '+c+' of 18 · '+label(key)+' · Gita badges earned: <span data-gl-count>'+mine+'</span></small><ol>'+
      CH.map((_,i)=>'<li class="'+(i+1===c?"glnow":"")+(stamp(i+1)?" glstamp":"")+'" title="Chapter '+(i+1)+(stamp(i+1)?" · stamp earned":"")+'">'+(stamp(i+1)?"✓":i+1)+'</li>').join("")+
      '</ol><small>A green stop is a chapter stamp: earn every badge in that chapter to collect it.</small><div class="glnav">'+
      (prev?'<button type="button" class="l33btn l33ghost" data-gl-go="'+prev+'">◀ '+esc(label(prev))+'</button>':"")+
      (next?'<button type="button" class="l33btn l33ghost" data-gl-go="'+next+'">'+esc(label(next))+' ▶</button>':(key==="bg/18/78"?'<small>🎉 You reached the end of the Bhagavad-gītā! Well done, Little Explorer.</small>':'<small>More Gita lessons are on the way.</small>'))+'</div></nav>';
  }
  const anchorP=t=>t?'<p class="l33anchor">'+t+'</p>':"";
  function hero(s){
    return '<header class="l33hero"><div class="l33tag">'+esc(label(s.key))+' · Category 01 · Persona 01 · Ages 3–8</div><h2 id="pie-gita-title">'+s.title+'</h2>'+
      '<p><b>Who is speaking?</b> '+s.who+'</p><p><b>What it teaches us:</b> '+s.teaches+'</p><div class="l33eee">'+s.eee.map(e=>'<span>'+e+'</span>').join("")+'</div></header>';
  }
  function says(s){return '<aside class="glsays" aria-label="What Śrīla Prabhupāda explains"><div class="l33ey">Śrīla Prabhupāda explains</div><p>'+s.prabhupada+'</p><small>A simple retelling of the purport, not a quotation. <a href="'+s.source+'" target="_blank" rel="noopener">Read the purport on Vedabase ↗</a></small></aside>'}
  function core(c){return '<article class="l33card"><div class="l33ey">01 · The Core Lesson</div><h3>'+c.title+'</h3><p class="l33lesson">“'+c.line+'”</p>'+c.story.map(p=>'<p>'+p+'</p>').join("")+'<p><b>Try it:</b> '+c.tryIt+'</p><small>'+c.eee+'</small>'+anchorP(c.anchor)+'</article>'}
  function fix(f){return '<article class="l33card"><div class="l33ey">02 · The Fix-It Conversation · 2 minutes</div><h3>'+f.title+'</h3><div class="l33talk">'+f.talk.map(t=>'<p><b>'+t[0]+':</b> '+t[1]+'</p>').join("")+'</div><p><b>Try it:</b> '+f.tryIt+'</p>'+anchorP(f.anchor)+'</article>'}
  function word(w){return '<article class="l33card"><div class="l33ey">05 · Sanskrit Word Cards · Ages 6–8</div><h3>'+w.title+'</h3><div class="glword">'+w.cards.map(c=>'<div><b lang="sa">'+c.sa+'</b><span class="glclap">👏 '+c.claps+'</span><p>'+c.means+'</p></div>').join("")+'</div><p>'+w.tryIt+'</p><small>The word meanings come from the verse’s word-for-word list on Vedabase.</small></article>'}
  function sound(d){return '<article class="l33card"><div class="l33ey">04 · The Fearless Sound Drill · 60 seconds</div><h3>'+d.title+'</h3><p>'+d.intro+'</p><div class="l33soundsteps">'+d.steps.map(x=>'<div><span>'+x[0]+'</span><b>'+x[1]+'</b><small>'+x[2]+'</small></div>').join("")+'</div><div class="l33call">'+d.call.map(t=>'<p><b>'+t[0]+':</b> '+t[1]+'</p>').join("")+'</div><div class="l33soundgame"><p data-gl-round role="status"></p><div class="l33stars" data-gl-stars aria-hidden="true">☆ ☆ ☆</div><button type="button" class="l33btn" data-gl-said>We said it!</button> <button type="button" class="l33btn l33ghost" data-gl-again>Start again</button></div>'+anchorP(d.anchor)+'</article>'}
  function home(h,s){return '<article class="l33card"><div class="l33ey">06 · Take-Home Family Card</div><div class="glhome" data-gl-card><h4>🏡 '+esc(label(s.key))+' · '+s.title+'</h4><p><b>Remember:</b> '+h.remember+'</p><p><b>This week:</b> '+h.week+'</p><p><b>Ask at dinner:</b> '+h.ask+'</p></div><div class="glnav"><button type="button" class="l33btn" data-gl-print>🖨️ Print card</button><button type="button" class="l33btn l33ghost" data-gl-copy>Copy card text</button></div><p class="glfeedback" data-gl-cardmsg role="status"></p></article>'}
  function note(n,s){return '<footer class="l33note"><h3>For parents &amp; educators</h3>'+n.paras.map(p=>'<p>'+p+'</p>').join("")+'<p><a href="'+s.source+'" target="_blank" rel="noopener">Read the original verse, word meanings, translation and purport on Vedabase ↗</a></p><h3>Verse anchors:</h3><ol>'+n.anchors.map(a=>'<li>'+a+'</li>').join("")+'</ol><small>No microphone, account or AI service is needed. Progress stays saved in this browser when storage is available.</small></footer>'}
  function render(root,s){
    const g=games[s.game.type];
    root.innerHTML=hero(s)+journey(s.key)+says(s)+core(s.core)+fix(s.fix)+
      '<article class="l33card" data-gl-game><div class="l33ey">03 · The Living Nature Walk / Physical Game · 3–5 minutes</div><h3>'+s.game.title+'</h3><p><b>Walk first:</b> '+s.game.walk+' <b>Sitting down?</b> '+s.game.seated+'</p><p><b>Then play:</b> '+s.game.play+'</p>'+(g?g.html(s.game):'<p>This game could not load.</p>')+'<p><b>Ages 3–5:</b> '+s.game.ages35+' <b>Ages 6–8:</b> '+s.game.ages68+'</p>'+anchorP(s.game.anchor)+'</article>'+
      sound(s.sound)+word(s.word)+home(s.home,s)+note(s.note,s);
    const q=sel=>root.querySelector(sel);
    root.querySelectorAll("[data-gl-go]").forEach(b=>b.onclick=()=>{const [bk,...pp]=b.dataset.glGo.split("/");if(typeof setVerse==="function")setVerse(bk,pp,true);else location.hash=bk+"-"+pp.join("-")});
    const api={key:s.key,store:"pie108."+s.key.split("/").join(".")+".nep-a."+s.game.type,
      win(){const b=badges();if(!b[s.key]){b[s.key]=1;store.set(BADGES,b)}const n=q("[data-gl-count]");if(n)n.textContent=Object.keys(badges()).filter(k=>badges()[k]&&isSB(k)===isSB(s.key)).length}};
    if(g)g.bind(q("[data-gl-game]"),s.game,api);
    /* sound drill: three tapped rounds, never claims to hear */
    let r=0;const pr=s.sound.prompts;
    const paint=()=>{q("[data-gl-round]").textContent=pr[r];q("[data-gl-stars]").textContent=[0,1,2].map(i=>i<r?"★":"☆").join(" ");q("[data-gl-said]").disabled=r===3};
    q("[data-gl-said]").onclick=()=>{if(r<3)r++;paint();if(r===3){q("[data-gl-again]").focus();try{if(window.PIE_CELEBRATE)PIE_CELEBRATE.fire("task",{el:q("[data-gl-stars]")})}catch{}}};
    q("[data-gl-again]").onclick=()=>{r=0;paint();q("[data-gl-said]").focus()};paint();
    /* take-home card */
    const card=q("[data-gl-card]"),msg=q("[data-gl-cardmsg]");
    q("[data-gl-copy]").onclick=()=>{const t=card.innerText;const ok=()=>msg.textContent="Card text copied.";const no=()=>msg.textContent="Copy did not work here. You can select the card text and copy it.";
      try{navigator.clipboard.writeText(t).then(ok,no)}catch{no()}};
    q("[data-gl-print]").onclick=()=>{try{const f=document.createElement("iframe");f.style.cssText="position:fixed;width:0;height:0;border:0;right:0;bottom:0";f.setAttribute("aria-hidden","true");document.body.appendChild(f);
      const d=f.contentWindow.document;d.open();d.write('<!doctype html><meta charset="utf-8"><title>'+esc(label(s.key))+'</title><body style="font-family:system-ui,sans-serif;padding:24px;max-width:560px"><div style="border:3px dashed #a62456;border-radius:16px;padding:18px">'+card.innerHTML+'</div><p style="font-size:12px;color:#666">PIE 108 · Little Explorers · '+esc(s.source)+'</p></body>');d.close();
      setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch{msg.textContent="Printing is not allowed here. Use Copy card text instead."}setTimeout(()=>f.remove(),2000)},150)}catch{msg.textContent="Printing is not allowed here. Use Copy card text instead."}};
  }
  function bind(root){
    if(!root)return;const key=root.dataset.gitaKey;
    load(key).then(s=>{if(root.isConnected)render(root,Object.assign({key},s))}).catch(()=>{if(root.isConnected)root.innerHTML='<p class="glload" role="status">This lesson could not load. Check your connection and reload the page. <a href="https://vedabase.io/en/library/'+esc(key)+'/" target="_blank" rel="noopener">Read the verse on Vedabase ↗</a></p>'});
  }

  /* ---------- Game: Spot and Tell ----------
     A foggy field; the child first asks for help to see (unlock), then taps fog to find the targets,
     tells what they saw by picking the true sentence, and in memory mode (6–8) finds each one again. */
  game("spot",{
    html(c){
      return '<div class="l33passport"><div class="l33score"><b>'+c.board+'</b><span data-sp-text aria-live="polite"></span></div><progress data-sp-prog max="1" value="0" aria-label="Steps done"></progress>'+
      '<div class="glmode"><label><input type="checkbox" data-sp-easy> Easy mode: sparkles show where to look</label><label><input type="checkbox" data-sp-mem> Memory mode (ages 6–8)</label></div>'+
      '<button type="button" class="l33btn" data-sp-unlock>'+c.unlock.btn+'</button>'+
      '<div class="glfield" role="group" aria-label="'+esc(c.fieldLabel)+'">'+c.tiles.map((t,i)=>'<button type="button" data-sp-tile="'+i+'"></button>').join("")+'</div>'+
      '<div class="gltell" data-sp-tell hidden><p class="glking" data-sp-q></p><div data-sp-opts></div></div>'+
      '<p class="glfeedback" data-sp-fb role="status"></p><p class="l33reward" data-sp-reward role="status" hidden>'+c.badge+'</p><button type="button" class="l33btn l33ghost" data-sp-reset>Play again</button></div>';
    },
    bind(root,c,api){
      const q=s=>root.querySelector(s),tiles=[...root.querySelectorAll("[data-sp-tile]")],T=c.tiles,targets=T.map((t,i)=>t.target?i:-1).filter(i=>i>=0);
      const fresh=()=>({un:false,open:[],told:[],mem:false,recall:[]}),nm=t=>t.name.replace(/^(a|an|the)\s+/i,"").toLowerCase();
      let st=fresh(),telling=-1,ask=-1;
      const okList=(a,f)=>Array.isArray(a)?[...new Set(a.filter(f))]:[];
      try{const s=JSON.parse(localStorage.getItem(api.store)||"null");if(s&&typeof s==="object"){
        const un=s.un===true,open=un?okList(s.open,i=>Number.isInteger(i)&&i>=0&&i<T.length):[],told=okList(s.told,i=>targets.includes(i)&&open.includes(i));
        const mem=s.mem===true,recall=told.length===targets.length&&mem?okList(s.recall,i=>targets.includes(i)):[];
        st={un,open,told,mem,recall}}}catch{}
      const save=()=>{try{localStorage.setItem(api.store,JSON.stringify(st))}catch{}};
      const easy=q("[data-sp-easy]"),mem=q("[data-sp-mem]");mem.checked=st.mem;
      const allTold=()=>st.told.length===targets.length;
      const recalling=()=>allTold()&&st.mem&&st.recall.length<targets.length;
      const done=()=>allTold()&&(!st.mem||st.recall.length===targets.length);
      const pending=()=>st.open.find(i=>targets.includes(i)&&!st.told.includes(i));
      function paint(m){
        const max=1+targets.length*2+(st.mem?targets.length:0),val=(st.un?1:0)+st.open.filter(i=>targets.includes(i)).length+st.told.length+st.recall.length;
        q("[data-sp-prog]").max=max;q("[data-sp-prog]").value=val;
        q("[data-sp-text]").textContent=done()?(c.allDone||"All found!"):st.told.length+"/"+targets.length+" "+(c.countWord||"found");
        q("[data-sp-unlock]").hidden=st.un;
        const pend=pending();telling=pend===undefined?-1:pend;
        ask=recalling()?targets.find(i=>!st.recall.includes(i)):-1;
        tiles.forEach((b,i)=>{const t=T[i],seen=st.open.includes(i)&&!recalling();
          b.className=seen?(t.target?"glfound":""):"glfog";
          if(!seen&&easy.checked&&st.un&&t.target&&(recalling()?ask===i:!st.open.includes(i)))b.classList.add("glhint");
          b.innerHTML=seen?'<span aria-hidden="true">'+t.emoji+'</span><small>'+esc(t.name)+'</small>':'<span aria-hidden="true">☁️</span>';
          b.setAttribute("aria-label",seen?t.name:"Foggy spot "+(i+1));
          b.disabled=!st.un||done()||telling>=0||(!recalling()&&st.open.includes(i))});
        const tell=q("[data-sp-tell]");
        if(telling>=0){const t=T[telling];tell.hidden=false;q("[data-sp-q]").textContent=c.tellAsk+" ("+t.name+")";
          const opts=[[t.tell.right,1],[t.tell.silly,0]];if(telling%2)opts.reverse();
          q("[data-sp-opts]").innerHTML=opts.map(o=>'<button type="button" class="l33btn l33ghost" data-sp-say="'+o[1]+'">💬 '+esc(o[0])+'</button>').join("");
          q("[data-sp-opts]").querySelectorAll("[data-sp-say]").forEach(b=>b.onclick=()=>{
            if(b.dataset.spSay==="1"){st.told.push(telling);save();const last=allTold();paint(last?(st.mem?c.memStart:c.winMsg):c.toldMsg);if(done())win();else focusFog()}
            else paint(t.tell.sillyMsg)})}
        else tell.hidden=true;
        q("[data-sp-reward]").hidden=!done();
        let def;
        if(done())def=c.winMsg;else if(!st.un)def=c.unlock.hint;else if(telling>=0)def=c.tellHint||"Choose the true answer.";
        else if(ask>=0)def=c.memAsk.replace("{x}",T[ask].name);else def="Tap a foggy spot to look. "+(targets.length-st.open.filter(i=>targets.includes(i)).length)+" special things are still hidden.";
        q("[data-sp-fb]").textContent=m||def;
      }
      const focusFog=()=>{const b=tiles.find(x=>!x.disabled);if(b)b.focus()};
      const win=()=>{api.win();q("[data-sp-reset]").focus()};
      q("[data-sp-unlock]").onclick=()=>{st.un=true;save();paint(c.unlock.msg);focusFog()};
      tiles.forEach((b,i)=>b.onclick=()=>{
        if(!st.un||done()||telling>=0)return;
        if(recalling()){if(i===ask){st.recall.push(i);save();paint(done()?c.winMsg:"Yes! You remembered the "+nm(T[i])+".");if(done())win();else focusFog()}else paint("Not that spot. Think back… where did you see the "+nm(T[ask])+"?");return}
        if(st.open.includes(i))return;st.open.push(i);save();const t=T[i];
        if(t.target){paint(t.found);const f=q("[data-sp-opts] button");if(f)f.focus()}else{paint(t.msg);focusFog()}});
      easy.onchange=()=>paint();
      mem.onchange=()=>{st.mem=mem.checked;st.recall=[];save();paint(st.mem?(c.memOnMsg||"Memory mode on: after you find them all, find each one again from memory."):"Memory mode off.");if(done())api.win()};
      q("[data-sp-reset]").onclick=()=>{st=fresh();st.mem=mem.checked;save();paint();q("[data-sp-unlock]").focus()};
      paint();if(done())api.win();
    }
  });

  /* ---------- Game: Match It ----------
     Tap a clue on the left, then its partner on the right. Easy mode plays the "easy" pairs only.
     Optional finish question: pick the kind, true choice. */
  game("match",{
    html(c){
      return '<div class="l33passport"><div class="l33score"><b>'+c.board+'</b><span data-mt-text aria-live="polite"></span></div><progress data-mt-prog max="1" value="0" aria-label="Pairs matched"></progress>'+
      '<div class="glmode"><label><input type="checkbox" data-mt-easy> Easy mode: '+(c.easy||[]).length+' pairs</label></div>'+
      '<div class="glmatch"><div role="group" aria-label="'+esc(c.leftTitle)+'"><p class="glcol">'+c.leftTitle+'</p><div data-mt-left></div></div><div role="group" aria-label="'+esc(c.rightTitle)+'"><p class="glcol">'+c.rightTitle+'</p><div data-mt-right></div></div></div>'+
      (c.finish?'<div class="gltell" data-mt-finish hidden><p class="glking">'+c.finish.ask+'</p>'+c.finish.options.map((o,i)=>'<button type="button" class="l33btn l33ghost" data-mt-opt="'+i+'">💬 '+o.t+'</button>').join("")+'</div>':"")+
      '<p class="glfeedback" data-mt-fb role="status"></p><p class="l33reward" data-mt-reward role="status" hidden>'+c.badge+'</p><button type="button" class="l33btn l33ghost" data-mt-reset>Play again</button></div>';
    },
    bind(root,c,api){
      const q=s=>root.querySelector(s),P=c.pairs,easy=q("[data-mt-easy]"),lc=t=>c.keepCase?t:t.toLowerCase();
      const fresh=()=>({easy:false,done:[],fin:false});
      let st=fresh(),pick=-1;
      try{const s=JSON.parse(localStorage.getItem(api.store)||"null");if(s&&typeof s==="object"){
        const e=s.easy===true,set=e&&c.easy?c.easy:P.map((_,i)=>i);
        const done=Array.isArray(s.done)?[...new Set(s.done.filter(i=>set.includes(i)))]:[];
        st={easy:e,done,fin:s.fin===true&&done.length===set.length&&!!c.finish}}}catch{}
      easy.checked=st.easy;
      const save=()=>{try{localStorage.setItem(api.store,JSON.stringify(st))}catch{}};
      const set=()=>st.easy&&c.easy?c.easy:P.map((_,i)=>i);
      const right=()=>{const a=set().slice();return a.slice(1).concat(a[0]).reverse()};
      const matched=()=>st.done.length===set().length;
      const done=()=>matched()&&(!c.finish||st.fin);
      function paint(m){
        const S=set();q("[data-mt-prog]").max=S.length+(c.finish?1:0);q("[data-mt-prog]").value=st.done.length+(st.fin?1:0);
        q("[data-mt-text]").textContent=st.done.length+"/"+S.length+" matched";
        q("[data-mt-left]").innerHTML=S.map(i=>{const d=st.done.includes(i);return '<button type="button" class="glpair'+(d?" glok":"")+'" data-mt-a="'+i+'" aria-pressed="'+(pick===i)+'"'+(d?" disabled":"")+'><span aria-hidden="true">'+P[i].a.emoji+'</span> '+esc(P[i].a.label)+(d?" ✓":"")+'</button>'}).join("");
        q("[data-mt-right]").innerHTML=right().map(i=>{const d=st.done.includes(i);return '<button type="button" class="glpair'+(d?" glok":"")+'" data-mt-b="'+i+'"'+(d||pick<0?" disabled":"")+'><span aria-hidden="true">'+P[i].b.emoji+'</span> '+esc(P[i].b.label)+(d?" ✓":"")+'</button>'}).join("");
        root.querySelectorAll("[data-mt-a]").forEach(b=>b.onclick=()=>{pick=+b.dataset.mtA;paint(c.pickMsg.replace("{x}",lc(P[pick].a.label)));const f=root.querySelector("[data-mt-b]:not(:disabled)");if(f)f.focus()});
        root.querySelectorAll("[data-mt-b]").forEach(b=>b.onclick=()=>{const j=+b.dataset.mtB;if(pick<0)return;
          if(j===pick){st.done.push(j);save();const msg=P[j].msg;pick=-1;
            if(matched()&&c.finish){paint(msg+" "+c.finishStart);const f=root.querySelector("[data-mt-opt]");if(f)f.focus()}
            else if(done()){paint(msg+" "+c.winMsg);api.win();q("[data-mt-reset]").focus()}
            else{paint(msg);const f=root.querySelector("[data-mt-a]:not(:disabled)");if(f)f.focus()}}
          else{const w=c.wrongMsg.replace("{x}",lc(P[pick].a.label)).replace("{y}",lc(P[j].b.label));pick=-1;paint(w);const f=root.querySelector("[data-mt-a]:not(:disabled)");if(f)f.focus()}});
        if(c.finish){q("[data-mt-finish]").hidden=!matched()||st.fin;}
        q("[data-mt-reward]").hidden=!done();
        let def;if(done())def=c.winMsg;else if(matched())def=c.finishStart;else if(pick>=0)def=c.pickMsg.replace("{x}",lc(P[pick].a.label));else def=c.startMsg;
        q("[data-mt-fb]").textContent=m||def;
      }
      if(c.finish)root.querySelectorAll("[data-mt-opt]").forEach(b=>b.onclick=()=>{if(!matched()||st.fin)return;const o=c.finish.options[+b.dataset.mtOpt];
        if(o.ok){st.fin=true;save();paint(o.msg+" "+c.winMsg);api.win();q("[data-mt-reset]").focus()}else paint(o.msg)});
      easy.onchange=()=>{st={easy:easy.checked,done:[],fin:false};pick=-1;save();paint(easy.checked?"Easy mode: "+set().length+" pairs.":"All "+P.length+" pairs.")};
      q("[data-mt-reset]").onclick=()=>{st={easy:easy.checked,done:[],fin:false};pick=-1;save();paint();const f=root.querySelector("[data-mt-a]");if(f)f.focus()};
      paint();if(done())api.win();
    }
  });

  /* ---------- Game: Step by Step ----------
     Each set is a little job; tap its steps in the right order. Easy mode makes the next step sparkle. */
  game("order",{
    html(c){
      return '<div class="l33passport"><div class="l33score"><b>'+c.board+'</b><span data-or-text aria-live="polite"></span></div><progress data-or-prog max="1" value="0" aria-label="Steps placed"></progress>'+
      '<div class="glmode"><label><input type="checkbox" data-or-easy> Easy mode: the next step sparkles</label></div>'+
      '<p class="glking" data-or-name></p><ol class="glsteps" data-or-done aria-label="Steps in order"></ol><div class="glcards" role="group" aria-label="Step cards" data-or-cards></div>'+
      '<p class="glfeedback" data-or-fb role="status"></p><p class="l33reward" data-or-reward role="status" hidden>'+c.badge+'</p><button type="button" class="l33btn l33ghost" data-or-reset>Play again</button></div>';
    },
    bind(root,c,api){
      const q=s=>root.querySelector(s),S=c.sets,easy=q("[data-or-easy]"),total=S.reduce((a,x)=>a+x.steps.length,0);
      let st={set:0,placed:0};
      try{const s=JSON.parse(localStorage.getItem(api.store)||"null");if(s&&Number.isInteger(s.set)&&s.set>=0&&s.set<=S.length&&Number.isInteger(s.placed)&&s.placed>=0&&(s.set===S.length?s.placed===0:s.placed<S[s.set].steps.length))st={set:s.set,placed:s.placed}}catch{}
      const save=()=>{try{localStorage.setItem(api.store,JSON.stringify(st))}catch{}};
      const done=()=>st.set===S.length;
      const mix=n=>perm(n,1);
      function paint(m){
        const before=S.slice(0,Math.min(st.set,S.length)).reduce((a,x)=>a+x.steps.length,0);
        q("[data-or-prog]").max=total;q("[data-or-prog]").value=before+st.placed;
        q("[data-or-text]").textContent=done()?(c.allDone||"All in order!"):(c.unit||"Story")+" "+(st.set+1)+" of "+S.length;
        if(done()){q("[data-or-name]").textContent="";q("[data-or-done]").innerHTML="";q("[data-or-cards]").innerHTML=""}
        else{const set=S[st.set],order=mix(set.steps.length);
          q("[data-or-name]").textContent=(c.namePrefix||"")+set.name;
          q("[data-or-done]").innerHTML=set.steps.slice(0,st.placed).map(x=>'<li><span aria-hidden="true">'+x.emoji+'</span> '+esc(x.label)+'</li>').join("");
          q("[data-or-cards]").innerHTML=order.filter(i=>i>=st.placed).map(i=>'<button type="button" class="glpair'+(easy.checked&&i===st.placed?" glhintb":"")+'" data-or-card="'+i+'"><span aria-hidden="true">'+set.steps[i].emoji+'</span> '+esc(set.steps[i].label)+'</button>').join("");
          root.querySelectorAll("[data-or-card]").forEach(b=>b.onclick=()=>{const i=+b.dataset.orCard;
            if(i===st.placed){st.placed++;let msg="Yes! Next step?";
              if(st.placed===set.steps.length){msg=set.doneMsg;st.set++;st.placed=0;if(done()){save();paint(msg+" "+c.winMsg);api.win();q("[data-or-reset]").focus();return}msg+=" "+(c.nextMsg||"Now the next one.")}
              save();paint(msg);const f=root.querySelector("[data-or-card]");if(f)f.focus()}
            else paint(c.wrongMsg)})}
        q("[data-or-reward]").hidden=!done();
        q("[data-or-fb]").textContent=m||(done()?c.winMsg:st.placed?"What comes next?":c.startMsg);
      }
      easy.onchange=()=>paint();
      q("[data-or-reset]").onclick=()=>{st={set:0,placed:0};save();paint();const f=root.querySelector("[data-or-card]");if(f)f.focus()};
      paint();if(done())api.win();
    }
  });

  /* ---------- Game: Stepping-Stone Path ----------
     Hop along the stones; a stone with a block asks a choice. The kind choice clears the block. */
  game("path",{
    html(c){
      return '<div class="l33passport"><div class="l33score"><b>'+c.board+'</b><span data-pa-text aria-live="polite"></span></div><progress data-pa-prog max="1" value="0" aria-label="Stones crossed"></progress>'+
      '<div class="glmode"><label><input type="checkbox" data-pa-easy> Easy mode: a 🌼 marks the kind choice</label></div>'+
      '<ol class="glpath" data-pa-path aria-label="The path"></ol><button type="button" class="l33btn" data-pa-hop>🦶 Hop to the next stone</button>'+
      '<div class="gltell" data-pa-ask hidden><p class="glking" data-pa-q></p><div data-pa-opts></div></div>'+
      '<p class="glfeedback" data-pa-fb role="status"></p><p class="l33reward" data-pa-reward role="status" hidden>'+c.badge+'</p><button type="button" class="l33btn l33ghost" data-pa-reset>Play again</button></div>';
    },
    bind(root,c,api){
      const q=s=>root.querySelector(s),N=c.stones.length,easy=q("[data-pa-easy]");
      let st={pos:0,ask:false};
      try{const s=JSON.parse(localStorage.getItem(api.store)||"null");if(s&&Number.isInteger(s.pos)&&s.pos>=0&&s.pos<=N)st={pos:s.pos,ask:s.ask===true&&s.pos<N&&!!c.stones[s.pos].block}}catch{}
      const save=()=>{try{localStorage.setItem(api.store,JSON.stringify(st))}catch{}};
      const done=()=>st.pos===N;
      function paint(m){
        q("[data-pa-prog]").max=N;q("[data-pa-prog]").value=st.pos;
        q("[data-pa-text]").textContent=done()?"Made it!":st.pos+"/"+N+" stones";
        q("[data-pa-path]").innerHTML=c.stones.map((x,i)=>'<li class="'+(i<st.pos?"glpast":i===st.pos?"glnext":"")+'" aria-label="Stone '+(i+1)+(i<st.pos?", crossed":x.block?", has a block":"")+'">'+(i<st.pos?(x.block?(c.clearEmoji||"🌼"):"✓"):(x.block?(c.blockEmoji||"🧱"):x.emoji||"🪨"))+'</li>').join("")+'<li class="glgoal" aria-label="Goal">'+c.goal+'</li>';
        const s=c.stones[st.pos],asking=!done()&&st.ask;
        q("[data-pa-hop]").hidden=done()||asking;
        q("[data-pa-ask]").hidden=!asking;
        if(asking){q("[data-pa-q]").textContent=(c.blockEmoji||"🧱")+" "+s.block.text;
          const o=[[s.block.good,1],[s.block.bad,0]];if(st.pos%2)o.reverse();
          q("[data-pa-opts]").innerHTML=o.map(x=>'<button type="button" class="l33btn l33ghost" data-pa-say="'+x[1]+'">'+(easy.checked&&x[1]?"🌼 ":"💬 ")+esc(x[0])+'</button>').join("");
          root.querySelectorAll("[data-pa-say]").forEach(b=>b.onclick=()=>{if(b.dataset.paSay==="1"){st.pos++;st.ask=false;save();paint(s.block.goodMsg+(done()?" "+c.winMsg:""));if(done()){api.win();q("[data-pa-reset]").focus()}else q("[data-pa-hop]").focus()}else paint(s.block.badMsg)})}
        q("[data-pa-reward]").hidden=!done();
        q("[data-pa-fb]").textContent=m||(done()?c.winMsg:asking?c.askMsg:c.startMsg);
      }
      q("[data-pa-hop]").onclick=()=>{if(done())return;const s=c.stones[st.pos];
        if(s.block){st.ask=true;save();paint(c.askMsg);const f=root.querySelector("[data-pa-say]");if(f)f.focus()}
        else{st.pos++;save();paint(done()?c.winMsg:(s.msg||"Hop! Nice and steady."));if(done()){api.win();q("[data-pa-reset]").focus()}}};
      easy.onchange=()=>paint();
      q("[data-pa-reset]").onclick=()=>{st={pos:0,ask:false};save();paint();q("[data-pa-hop]").focus()};
      paint();if(done())api.win();
    }
  });

  /* ---------- Game: Memory Pairs ----------
     Cards face down; turn two at a time to find pairs. No timers: a non-pair turns back on the next tap. */
  game("memory",{
    html(c){
      return '<div class="l33passport"><div class="l33score"><b>'+c.board+'</b><span data-me-text aria-live="polite"></span></div><progress data-me-prog max="1" value="0" aria-label="Pairs found"></progress>'+
      '<div class="glmode"><label><input type="checkbox" data-me-easy> Easy mode: '+c.easy.length+' pairs</label></div>'+
      '<div class="glmem" role="group" aria-label="Memory cards" data-me-grid></div>'+
      '<p class="glfeedback" data-me-fb role="status"></p><p class="l33reward" data-me-reward role="status" hidden>'+c.badge+'</p><button type="button" class="l33btn l33ghost" data-me-reset>Play again</button></div>';
    },
    bind(root,c,api){
      const q=s=>root.querySelector(s),P=c.pairs,easy=q("[data-me-easy]");
      let st={easy:false,found:[]},up=[];
      try{const s=JSON.parse(localStorage.getItem(api.store)||"null");if(s&&typeof s==="object"){const e=s.easy===true,ids=e?c.easy:P.map((_,i)=>i);st={easy:e,found:Array.isArray(s.found)?[...new Set(s.found.filter(i=>ids.includes(i)))]:[]}}}catch{}
      easy.checked=st.easy;
      const save=()=>{try{localStorage.setItem(api.store,JSON.stringify(st))}catch{}};
      const ids=()=>st.easy?c.easy:P.map((_,i)=>i);
      const deck=()=>{const d=[];ids().forEach(i=>{d.push(i);d.push(i)});return perm(d.length,3).map(k=>d[k])};
      const done=()=>st.found.length===ids().length;
      function paint(m){
        const D=deck();q("[data-me-prog]").max=ids().length;q("[data-me-prog]").value=st.found.length;
        q("[data-me-text]").textContent=st.found.length+"/"+ids().length+" pairs";
        q("[data-me-grid]").innerHTML=D.map((pi,k)=>{const open=st.found.includes(pi)||up.includes(k);return '<button type="button" class="'+(st.found.includes(pi)?"glfound":open?"glopen":"glfog")+'" data-me-card="'+k+'" aria-label="'+(open?esc(P[pi].label):"Card "+(k+1)+", face down")+'"'+(st.found.includes(pi)?" disabled":"")+'>'+(open?'<span aria-hidden="true">'+P[pi].emoji+'</span><small>'+esc(P[pi].label)+'</small>':'<span aria-hidden="true">'+(c.back||"⭐")+'</span>')+'</button>'}).join("");
        root.querySelectorAll("[data-me-card]").forEach(b=>b.onclick=()=>{const k=+b.dataset.meCard,D2=deck();
          if(up.length===2){up=[];}
          if(up.includes(k))return;up.push(k);
          if(up.length===2){const a=D2[up[0]],b2=D2[up[1]];
            if(a===b2){st.found.push(a);up=[];save();if(done()){paint(P[a].msg+" "+c.winMsg);api.win();q("[data-me-reset]").focus()}else{paint(P[a].msg);focusNext()}}
            else paint(c.missMsg)}
          else paint("Now find its partner.");
          const again=root.querySelector('[data-me-card="'+k+'"]');if(again&&!again.disabled&&up.length)again.focus()});
        q("[data-me-reward]").hidden=!done();
        q("[data-me-fb]").textContent=m||(done()?c.winMsg:c.startMsg);
      }
      const focusNext=()=>{const f=root.querySelector("[data-me-card]:not(:disabled)");if(f)f.focus()};
      easy.onchange=()=>{st={easy:easy.checked,found:[]};up=[];save();paint(easy.checked?"Easy mode: "+c.easy.length+" pairs.":"All "+P.length+" pairs.")};
      q("[data-me-reset]").onclick=()=>{st={easy:easy.checked,found:[]};up=[];save();paint();focusNext()};
      paint();if(done())api.win();
    }
  });

  /* ---------- Game: Build It ----------
     Pick the real parts from a shelf (silly things get kind feedback), then do the final action. */
  game("build",{
    html(c){
      return '<div class="l33passport"><div class="l33score"><b>'+c.board+'</b><span data-bu-text aria-live="polite"></span></div><progress data-bu-prog max="1" value="0" aria-label="Parts added"></progress>'+
      '<div class="glmode"><label><input type="checkbox" data-bu-easy> Easy mode: hide the silly things</label></div>'+
      '<p class="glcol">The shelf</p><div class="glcards" role="group" aria-label="Parts shelf" data-bu-shelf></div>'+
      '<div class="glbuilt" aria-label="'+esc(c.builtLabel)+'"><span class="glbig" aria-hidden="true">'+c.base+'</span><span data-bu-built></span></div>'+
      '<button type="button" class="l33btn" data-bu-final hidden>'+c.final.btn+'</button>'+
      '<p class="glfeedback" data-bu-fb role="status"></p><p class="l33reward" data-bu-reward role="status" hidden>'+c.badge+'</p><button type="button" class="l33btn l33ghost" data-bu-reset>Play again</button></div>';
    },
    bind(root,c,api){
      const q=s=>root.querySelector(s),P=c.parts,need=P.filter(x=>x.real).length,easy=q("[data-bu-easy]");
      let st={added:[],fin:false};
      try{const s=JSON.parse(localStorage.getItem(api.store)||"null");if(s&&typeof s==="object"){const a=Array.isArray(s.added)?[...new Set(s.added.filter(i=>Number.isInteger(i)&&P[i]&&P[i].real))]:[];st={added:a,fin:s.fin===true&&a.length===need}}}catch{}
      const save=()=>{try{localStorage.setItem(api.store,JSON.stringify(st))}catch{}};
      const full=()=>st.added.length===need,done=()=>st.fin;
      function paint(m){
        q("[data-bu-prog]").max=need+1;q("[data-bu-prog]").value=st.added.length+(st.fin?1:0);
        q("[data-bu-text]").textContent=done()?"All done!":st.added.length+"/"+need+" parts";
        q("[data-bu-shelf]").innerHTML=P.map((x,i)=>st.added.includes(i)||(!x.real&&easy.checked)?"":'<button type="button" class="glpair" data-bu-part="'+i+'"'+(full()?" disabled":"")+'><span aria-hidden="true">'+x.emoji+'</span> '+esc(x.label)+'</button>').join("");
        q("[data-bu-built]").textContent=st.added.length?st.added.map(i=>P[i].emoji).join(" "):c.emptyText;
        q("[data-bu-final]").hidden=!full()||done();
        root.querySelectorAll("[data-bu-part]").forEach(b=>b.onclick=()=>{const i=+b.dataset.buPart,x=P[i];if(full())return;
          if(!x.real){paint(x.msg);return}
          st.added.push(i);save();paint(full()?c.fullMsg:(x.msg||"Added!")+" "+(need-st.added.length)+" more to go.");
          if(full())q("[data-bu-final]").focus();else{const f=root.querySelector("[data-bu-part]");if(f)f.focus()}});
        q("[data-bu-reward]").hidden=!done();
        q("[data-bu-fb]").textContent=m||(done()?c.final.msg:full()?c.fullMsg:c.startMsg);
      }
      q("[data-bu-final]").onclick=()=>{if(!full()||st.fin)return;st.fin=true;save();paint(c.final.msg);api.win();q("[data-bu-reset]").focus()};
      easy.onchange=()=>paint();
      q("[data-bu-reset]").onclick=()=>{st={added:[],fin:false};save();paint();const f=root.querySelector("[data-bu-part]");if(f)f.focus()};
      paint();if(done())api.win();
    }
  });

  /* ---------- Game: Listen Closely (Teacher Says) ----------
     Each instruction either starts with the magic words or not. Do it, or stay still. */
  game("listen",{
    html(c){
      return '<div class="l33passport"><div class="l33score"><b>'+c.board+'</b><span data-li-text aria-live="polite"></span></div><progress data-li-prog max="1" value="0" aria-label="Instructions done"></progress>'+
      '<div class="glmode"><label><input type="checkbox" data-li-easy> Easy mode: '+c.easy+' instructions</label></div>'+
      '<div class="gltell"><p class="glking glbigtext" data-li-cmd aria-live="polite"></p><div class="glnav"><button type="button" class="l33btn" data-li-do>'+c.doBtn+'</button><button type="button" class="l33btn l33ghost" data-li-still>'+c.stillBtn+'</button></div></div>'+
      '<p class="glfeedback" data-li-fb role="status"></p><p class="l33reward" data-li-reward role="status" hidden>'+c.badge+'</p><button type="button" class="l33btn l33ghost" data-li-reset>Play again</button></div>';
    },
    bind(root,c,api){
      const q=s=>root.querySelector(s),I=c.items,easy=q("[data-li-easy]");
      let st={i:0,easy:false};
      try{const s=JSON.parse(localStorage.getItem(api.store)||"null");if(s&&typeof s==="object"){const e=s.easy===true,n=e?c.easy:I.length;if(Number.isInteger(s.i)&&s.i>=0&&s.i<=n)st={i:s.i,easy:e}}}catch{}
      easy.checked=st.easy;
      const save=()=>{try{localStorage.setItem(api.store,JSON.stringify(st))}catch{}};
      const N=()=>st.easy?c.easy:I.length,done=()=>st.i>=N();
      function paint(m){
        q("[data-li-prog]").max=N();q("[data-li-prog]").value=st.i;
        q("[data-li-text]").textContent=done()?"All done!":(st.i+1)+" of "+N();
        q("[data-li-cmd]").textContent=done()?"🎉":(I[st.i].says?c.magic+" ":"")+I[st.i].t;
        q("[data-li-do]").disabled=q("[data-li-still]").disabled=done();
        q("[data-li-reward]").hidden=!done();
        q("[data-li-fb]").textContent=m||(done()?c.winMsg:c.startMsg);
      }
      const answer=does=>{if(done())return;const it=I[st.i];
        if(does===!!it.says){st.i++;save();if(done()){paint(c.winMsg);api.win();q("[data-li-reset]").focus()}else paint(does?c.rightDo:c.rightStill)}
        else paint(does?c.wrongDo:c.wrongStill)};
      q("[data-li-do]").onclick=()=>answer(true);q("[data-li-still]").onclick=()=>answer(false);
      easy.onchange=()=>{st={i:0,easy:easy.checked};save();paint()};
      q("[data-li-reset]").onclick=()=>{st={i:0,easy:easy.checked};save();paint();q("[data-li-do]").focus()};
      paint();if(done())api.win();
    }
  });

  /* ---------- Game: Sort It ----------
     One card at a time; tap the basket it belongs in. Easy mode plays the first few cards. */
  game("sort",{
    html(c){
      return '<div class="l33passport"><div class="l33score"><b>'+c.board+'</b><span data-so-text aria-live="polite"></span></div><progress data-so-prog max="1" value="0" aria-label="Cards sorted"></progress>'+
      '<div class="glmode"><label><input type="checkbox" data-so-easy> Easy mode: '+c.easy+' cards</label></div>'+
      '<div class="gltell"><p class="glking glbigtext" data-so-card aria-live="polite"></p><div class="glbaskets">'+c.baskets.map(b=>'<button type="button" class="glpair" data-so-b="'+b.id+'"><span aria-hidden="true">'+b.emoji+'</span> '+esc(b.label)+'</button>').join("")+'</div></div>'+
      '<div class="glsorted">'+c.baskets.map(b=>'<div><b>'+b.emoji+' '+esc(b.label)+'</b><ul data-so-in="'+b.id+'"></ul></div>').join("")+'</div>'+
      '<p class="glfeedback" data-so-fb role="status"></p><p class="l33reward" data-so-reward role="status" hidden>'+c.badge+'</p><button type="button" class="l33btn l33ghost" data-so-reset>Play again</button></div>';
    },
    bind(root,c,api){
      const q=s=>root.querySelector(s),C=c.cards,easy=q("[data-so-easy]");
      let st={i:0,easy:false};
      try{const s=JSON.parse(localStorage.getItem(api.store)||"null");if(s&&typeof s==="object"){const e=s.easy===true,n=e?c.easy:C.length;if(Number.isInteger(s.i)&&s.i>=0&&s.i<=n)st={i:s.i,easy:e}}}catch{}
      easy.checked=st.easy;
      const save=()=>{try{localStorage.setItem(api.store,JSON.stringify(st))}catch{}};
      const N=()=>st.easy?c.easy:C.length,done=()=>st.i>=N();
      function paint(m){
        q("[data-so-prog]").max=N();q("[data-so-prog]").value=st.i;
        q("[data-so-text]").textContent=done()?"All sorted!":(st.i+1)+" of "+N();
        q("[data-so-card]").textContent=done()?"🎉":C[st.i].t;
        root.querySelectorAll("[data-so-b]").forEach(b=>b.disabled=done());
        c.baskets.forEach(b=>{q('[data-so-in="'+b.id+'"]').innerHTML=C.slice(0,st.i).filter(x=>x.to===b.id).map(x=>'<li>'+esc(x.t)+'</li>').join("")});
        q("[data-so-reward]").hidden=!done();
        q("[data-so-fb]").textContent=m||(done()?c.winMsg:c.startMsg);
      }
      root.querySelectorAll("[data-so-b]").forEach(b=>b.onclick=()=>{if(done())return;const x=C[st.i];
        if(b.dataset.soB===x.to){st.i++;save();if(done()){paint(x.msg+" "+c.winMsg);api.win();q("[data-so-reset]").focus()}else paint(x.msg)}
        else paint(x.wrong||c.wrongMsg)});
      easy.onchange=()=>{st={i:0,easy:easy.checked};save();paint()};
      q("[data-so-reset]").onclick=()=>{st={i:0,easy:easy.checked};save();paint();const f=root.querySelector("[data-so-b]");if(f)f.focus()};
      paint();if(done())api.win();
    }
  });

  /* ---------- Game: Grow or Shrink ----------
     A picture changes with each kind choice (a balloon shrinks, a plant grows). Easy mode marks the kind choice. */
  game("grow",{
    html(c){
      return '<div class="l33passport"><div class="l33score"><b>'+c.board+'</b><span data-gr-text aria-live="polite"></span></div><progress data-gr-prog max="1" value="0" aria-label="Kind choices"></progress>'+
      '<div class="glmode"><label><input type="checkbox" data-gr-easy> Easy mode: '+c.mark+' marks the kind choice</label></div>'+
      '<div class="glmeter" aria-hidden="true"><span data-gr-pic></span></div><p class="glking" data-gr-cap></p>'+
      '<div class="gltell" data-gr-ask><p class="glking glbigtext" data-gr-q></p><div data-gr-opts></div></div>'+
      '<p class="glfeedback" data-gr-fb role="status"></p><p class="l33reward" data-gr-reward role="status" hidden>'+c.badge+'</p><button type="button" class="l33btn l33ghost" data-gr-reset>Play again</button></div>';
    },
    bind(root,c,api){
      const q=s=>root.querySelector(s),R=c.rounds,N=R.length,easy=q("[data-gr-easy]");
      let st={i:0};
      try{const s=JSON.parse(localStorage.getItem(api.store)||"null");if(s&&Number.isInteger(s.i)&&s.i>=0&&s.i<=N)st={i:s.i}}catch{}
      const save=()=>{try{localStorage.setItem(api.store,JSON.stringify(st))}catch{}};
      const done=()=>st.i>=N;
      function paint(m){
        q("[data-gr-prog]").max=N;q("[data-gr-prog]").value=st.i;
        q("[data-gr-text]").textContent=done()?"All done!":st.i+"/"+N;
        const pic=q("[data-gr-pic]");pic.textContent=c.stages[st.i];pic.style.fontSize=(c.sizes?c.sizes[st.i]:64)+"px";
        q("[data-gr-cap]").textContent=c.caps?c.caps[st.i]:"";
        q("[data-gr-ask]").hidden=done();
        if(!done()){const r=R[st.i];q("[data-gr-q]").textContent=r.q;const o=[[r.good,1],[r.bad,0]];if(st.i%2)o.reverse();
          q("[data-gr-opts]").innerHTML=o.map(x=>'<button type="button" class="l33btn l33ghost" data-gr-say="'+x[1]+'">'+(easy.checked&&x[1]?c.mark+" ":"💬 ")+esc(x[0])+'</button>').join("");
          root.querySelectorAll("[data-gr-say]").forEach(b=>b.onclick=()=>{if(b.dataset.grSay==="1"){st.i++;save();if(done()){paint((r.goodMsg||c.goodMsg)+" "+c.winMsg);api.win();q("[data-gr-reset]").focus()}else{paint(r.goodMsg||c.goodMsg);const f=root.querySelector("[data-gr-say]");if(f)f.focus()}}else paint(r.badMsg||c.badMsg)})}
        q("[data-gr-reward]").hidden=!done();
        q("[data-gr-fb]").textContent=m||(done()?c.winMsg:c.startMsg);
      }
      easy.onchange=()=>paint();
      q("[data-gr-reset]").onclick=()=>{st={i:0};save();paint();const f=root.querySelector("[data-gr-say]");if(f)f.focus()};
      paint();if(done())api.win();
    }
  });

  /* ---------- Game: Copy the Pattern ----------
     Rounds get longer. Tap the move buttons in the same order. Memory mode hides the pattern once you start. */
  game("pattern",{
    html(c){
      return '<div class="l33passport"><div class="l33score"><b>'+c.board+'</b><span data-pt-text aria-live="polite"></span></div><progress data-pt-prog max="1" value="0" aria-label="Rhythms done"></progress>'+
      '<div class="glmode"><label><input type="checkbox" data-pt-mem> Memory mode (ages 6–8): the pattern hides once you start</label></div>'+
      '<div class="gltell"><p class="glking">The pattern:</p><p class="glbigtext glpat" data-pt-show aria-live="polite"></p><p class="glking">Your turn: <span data-pt-mine></span></p>'+
      '<div class="glcards" role="group" aria-label="Move buttons">'+c.buttons.map(b=>'<button type="button" class="glpair" data-pt-b="'+b.id+'"><span aria-hidden="true">'+b.emoji+'</span> '+esc(b.label)+'</button>').join("")+'</div></div>'+
      '<p class="glfeedback" data-pt-fb role="status"></p><p class="l33reward" data-pt-reward role="status" hidden>'+c.badge+'</p><button type="button" class="l33btn l33ghost" data-pt-reset>Play again</button></div>';
    },
    bind(root,c,api){
      const q=s=>root.querySelector(s),R=c.rounds,B=id=>c.buttons.find(b=>b.id===id),mem=q("[data-pt-mem]");
      let st={r:0},pos=0;
      try{const s=JSON.parse(localStorage.getItem(api.store)||"null");if(s&&Number.isInteger(s.r)&&s.r>=0&&s.r<=R.length)st={r:s.r}}catch{}
      const save=()=>{try{localStorage.setItem(api.store,JSON.stringify(st))}catch{}};
      const done=()=>st.r>=R.length;
      function paint(m){
        q("[data-pt-prog]").max=R.length;q("[data-pt-prog]").value=st.r;
        q("[data-pt-text]").textContent=done()?(c.allDone||"All rounds done!"):(c.unit||"Round")+" "+(st.r+1)+" of "+R.length;
        const pat=done()?[]:R[st.r];
        q("[data-pt-show]").textContent=done()?"🎉":(mem.checked&&pos>0?pat.map(()=>"❔").join(" "):pat.map(id=>B(id).emoji).join(" "));
        q("[data-pt-show]").setAttribute("aria-label",done()?"Done":(mem.checked&&pos>0?"Hidden pattern":pat.map(id=>B(id).label).join(", ")));
        q("[data-pt-mine]").textContent=pat.slice(0,pos).map(id=>B(id).emoji).join(" ")||"…";
        root.querySelectorAll("[data-pt-b]").forEach(b=>b.disabled=done());
        q("[data-pt-reward]").hidden=!done();
        q("[data-pt-fb]").textContent=m||(done()?c.winMsg:c.startMsg);
      }
      root.querySelectorAll("[data-pt-b]").forEach(b=>b.onclick=()=>{if(done())return;const pat=R[st.r];
        if(b.dataset.ptB===pat[pos]){pos++;
          if(pos===pat.length){st.r++;pos=0;save();if(done()){paint(c.winMsg);api.win();q("[data-pt-reset]").focus()}else paint(c.roundMsg)}
          else paint("Yes! What comes next?")}
        else{pos=0;paint(c.wrongMsg)}});
      mem.onchange=()=>{pos=0;paint()};
      q("[data-pt-reset]").onclick=()=>{st={r:0};pos=0;save();paint();const f=root.querySelector("[data-pt-b]");if(f)f.focus()};
      paint();if(done())api.win();
    }
  });

  return {match,chip,html,bind,define,game,label,done:()=>Object.assign({},DONE)};
})();
