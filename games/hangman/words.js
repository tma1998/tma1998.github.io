/* The words. Each line is: level | word | clue shown while you play | interesting line shown at the end.
   Level 1 is easiest, 3 is hardest. To add a word, copy a line and change it. Use capital letters. */
const WORDS = {
"Zimbabwe": `
1|VICTORIA FALLS|The smoke that thunders|On clear full-moon nights you can see a rainbow here in the dark.
1|GREAT ZIMBABWE|Ancient stone city near Masvingo|Its huge stone walls were built without any mortar.
1|HARARE|The capital city|It was called Salisbury until April 1982.
1|JACARANDA|Tree that turns the streets purple in October|Harare's purple October tree first came from South America.
1|ZAMBEZI|River between Zimbabwe and Zambia|It carries its water all the way to the Indian Ocean.
2|KARIBA|Huge lake with a dam wall, famous for kapenta|By volume, this is the largest man-made lake in the world.
2|BULAWAYO|Second biggest city, in Matabeleland|Zimbabwe's second city is nicknamed the City of Kings.
2|LIMPOPO|River you cross at Beitbridge|This river marks the border with South Africa.
2|MUTARE|City in the east, near the Mozambique border|The whole town was moved in 1896 to be nearer the railway.
2|MASVINGO|Town that used to be called Fort Victoria|It is the nearest city to Great Zimbabwe.
2|TRILLION|A one with twelve zeros after it|Zimbabwe once printed a 100 trillion dollar note.
2|FLAME LILY|The national flower, red and yellow|The national flower is beautiful, and every part of it is poisonous.
3|NYANGANI|Highest mountain, up in Nyanga|The highest mountain in the country, at 2,592 metres.
3|MATOBO|Hills of balancing rocks south of Bulawayo|These hills have more than 3,000 known rock art sites.
3|CHIMANIMANI|Mountains and a village in the far east|These mountains run along the border with Mozambique.
3|HWANGE|National park known for its elephants, and a coal town|The biggest national park in the country, about 14,600 square kilometres.
3|GONAREZHOU|National park in the south-east lowveld|This park's name means the place of elephants.
3|MANA POOLS|Zambezi valley park where you can walk with wildlife|It is named after four pools left behind by the Zambezi.
3|GREAT DYKE|Long ridge of hills, rich in platinum and chrome|A ridge about 550 kilometres long. Astronauts can see it from space.
3|MBIRA|Instrument played with the thumbs|In 2020 UNESCO listed making and playing it as world heritage.
3|SOAPSTONE|Soft rock that sculptors carve|The famous Zimbabwe Birds were carved from this soft rock.
3|MSASA|Woodland tree with bright spring leaves|Its new leaves come out red, then turn green.`,
"Animals": `
1|ELEPHANT|Biggest animal on land|A calf grows inside its mother for nearly two years.
1|GIRAFFE|Tallest animal in the world|It has seven neck bones, the same number as you.
1|CROCODILE|Waits in the river with a mouth full of teeth|It cannot stick its tongue out.
1|OCTOPUS|Sea animal with eight arms|It has three hearts and blue blood.
1|OSTRICH|Biggest bird, but it cannot fly|Its eye is bigger than its brain.
1|TORTOISE|Slow, and carries its house on its back|One named Jonathan is thought to have hatched around 1832.
1|KANGAROO|Hops, and keeps its baby in a pouch|A newborn is only about the size of a jellybean.
1|FLAMINGO|Pink bird that stands on one leg|It hatches grey. Its food slowly turns it pink.
1|BUTTERFLY|It starts life as a caterpillar|It tastes with its feet.
1|DOLPHIN|Clever sea animal that leaps and whistles|It sleeps with half of its brain at a time.
2|MOSQUITO|It bites you at night and spreads malaria|It is tiny, but it kills more people than any other animal on Earth.
2|CHEETAH|Fastest runner on land|This big cat chirps like a bird, and it purrs.
2|PANGOLIN|Scaly anteater that rolls into a ball|The only mammal covered in scales.
2|HIPPOPOTAMUS|Heavy river animal with a huge mouth|Its name is Greek for river horse.
2|CHAMELEON|Lizard that changes colour|Each eye can look in a different direction.
2|PORCUPINE|Covered in long, sharp quills|It cannot shoot its quills. They come off when something touches them.
2|MEERKAT|Small animal that stands up to keep watch|Adults teach their young how to handle scorpions.
2|ZEBRA|Black and white, and looks like a horse|No two have exactly the same stripes.
2|WARTHOG|Wild pig that runs with its tail in the air|It is named after the bumps on its face.
3|WOMBAT|Chubby Australian animal that digs burrows|Its droppings are shaped like cubes.
3|HYENA|It hunts at night and sounds like it is laughing|In a spotted hyena clan, the females are in charge.
3|JELLYFISH|See-through sea animal that stings|It has no brain and no heart.
3|OKAPI|Shy forest animal from the Congo|It has striped legs like a zebra, but its closest relative is the giraffe.
3|AARDVARK|Long-nosed night animal that eats ants and termites|Its name means earth pig in Afrikaans.`,
"Places": `
1|AUSTRALIA|Country and continent, home of the kangaroo|It is wider than the Moon.
1|CANADA|Its flag has a red maple leaf|It has the longest coastline of any country.
1|GREENLAND|Icy island with a colourful name|The largest island in the world.
1|SAHARA|Hot desert across North Africa|This desert is bigger than Australia.
1|MOUNT EVEREST|Highest peak in the world|It is still growing by a few millimetres every year.
1|MADAGASCAR|Big island east of Mozambique|The original home of every kind of lemur.
1|ANTARCTICA|Frozen continent at the South Pole|It is covered in ice, and it is the biggest desert on Earth.
2|KILIMANJARO|Snowy mountain in Tanzania|Africa's highest mountain has ice on top, close to the equator.
2|EGYPT|Land of pharaohs and the Nile|Its neighbour Sudan has more ancient pyramids than it does.
2|ICELAND|Cold island of volcanoes and hot springs|It has no standing army.
2|VENICE|Italian city with canals for streets|It stands on more than 100 small islands joined by hundreds of bridges.
2|BRAZIL|Football country, home of Rio and samba|France's longest land border is with this country, in South America.
2|LESOTHO|Small mountain kingdom in southern Africa|It is completely surrounded by one other country.
2|NAIROBI|Capital of Kenya|Wild lions live in a park about 7 kilometres from its city centre.
2|ISTANBUL|Turkish city once called Constantinople|One city, two continents: part is in Europe and part is in Asia.
2|VATICAN CITY|Where the Pope lives|The smallest country in the world.
2|ETHIOPIA|African country whose capital is Addis Ababa|Its calendar has 13 months.
3|NEPAL|Himalayan country next to India|The only country whose flag does not have four sides.
3|JAPAN|Land of sushi and samurai|A recount in 2023 found it has 14,125 islands.
3|MAURITIUS|Holiday island in the Indian Ocean|The dodo lived here and nowhere else.
3|NAMIBIA|Desert country west of Botswana|Its desert may be the oldest in the world.`,
"Food": `
1|WATERMELON|Big green fruit, red inside|More than nine tenths of it is water.
1|BANANA|Yellow fruit you peel|To a botanist, this is a berry.
1|STRAWBERRY|Red fruit with its seeds on the outside|To a botanist, this is not a berry. A banana is.
1|PINEAPPLE|Spiky fruit with a leafy crown|The plant can grow for more than a year before it even flowers.
1|CHOCOLATE|Sweet treat made from cocoa|The Aztecs used cocoa beans as money.
1|TOMATO|Red, and goes in soup, salad and relish|It is a fruit, and to a botanist it is also a berry.
1|MUSHROOM|Grows in the damp, shaped like an umbrella|It is more closely related to animals than to plants.
2|AVOCADO|Creamy green fruit with one big stone|It does not ripen on the tree, only after it is picked.
2|CARROT|Orange root that rabbits are said to love|Before orange ones took over, many were purple.
2|PEANUT|Its butter goes on bread|It is not a nut. It is related to beans and grows underground.
2|POPCORN|Cinema snack|It pops when the water inside the grain turns to steam.
2|CUCUMBER|Long, green and cool in a salad|About 95 percent of it is water.
2|COFFEE|Hot drink that wakes you up|The bean is really the seed of a small red fruit.
2|HONEY|Sweet and golden, made by bees|Kept sealed, it can last for years without going bad.
2|SANDWICH|Two slices of bread with a filling|It is named after an English earl.
3|SADZA|Goes with relish and is eaten with the hands|Thick maize-meal porridge, eaten all over Zimbabwe.
3|CASHEW|Curved, pale nut|It grows hanging from the bottom of a fruit.
3|VANILLA|Plain-looking ice cream flavour|The flavour comes from the pod of an orchid.
3|SAFFRON|Red threads that turn rice yellow|This costly spice is picked by hand from crocus flowers.
3|GINGER|Hot, knobbly root used in tea and biscuits|The part we eat is an underground stem, not a root.
3|CHILLI|Small pepper that burns your mouth|Birds cannot feel its burn, so they spread its seeds.
3|MAIZE|Crop that mealie-meal is made from|A cob nearly always has an even number of rows.
3|CHEDDAR|Popular hard cheese|This cheese is named after a village in England.`,
"Nature": `
1|LIGHTNING|Bright flash in a storm|It is about five times hotter than the surface of the Sun.
1|RAINBOW|Seven colours after the rain|Seen from high in the air, it can be a full circle.
1|SUNFLOWER|Tall yellow flower grown for its oil|Young ones turn during the day to follow the Sun.
1|VOLCANO|Mountain that erupts|The word comes from Vulcan, the Roman god of fire.
1|WATERFALL|A river dropping over a cliff|The world's highest, Angel Falls, drops 979 metres.
1|THUNDER|Loud rumble in a storm|It is the sound of air suddenly heated by lightning.
1|EARTHQUAKE|When the ground shakes|About 500,000 a year can be measured. Most are too small to feel.
2|DIAMOND|Hard, clear stone found in rings|It is made of carbon, just like the graphite in a pencil.
2|BAMBOO|What pandas eat|Some kinds can grow about 90 centimetres in one day.
2|CACTUS|Prickly desert plant|Its spines are really leaves.
2|TORNADO|Spinning funnel of wind|North of the equator, most of them spin anticlockwise.
2|SNOWFLAKE|Tiny piece of frozen white weather|It nearly always has six sides or six arms.
2|HURRICANE|Giant storm that forms over warm sea|A cyclone and a typhoon are the same kind of storm.
2|QUICKSAND|Wet ground that swallows your feet in films|You float in it, so a person cannot sink all the way under.
3|BAOBAB|Fat-trunked tree that looks upside down|A big one can hold more than 100,000 litres of water.
3|AVALANCHE|Snow rushing down a mountain|The fastest ones race downhill at over 300 kilometres an hour.
3|GLACIER|Slow river of ice|Ice like this holds about 69 percent of the world's fresh water.
3|TSUNAMI|Giant wave caused by an undersea quake|Out in the deep ocean it can travel as fast as a jet plane.
3|PETRICHOR|Rare word for a smell you notice when it rains|The name for the smell of rain on dry ground.`,
"The body": `
1|SKELETON|All your bones together|A baby has more bones than an adult.
1|TONGUE|You taste and talk with it|Every part of it can taste sweet, sour, salty and bitter.
1|STOMACH|Where your food goes first|It keeps making a new lining so that it does not digest itself.
1|FINGERPRINT|Police look for it at a crime scene|Even identical twins have different ones.
1|SHOULDER|Where your arm joins your body|The joint that can move in the most directions.
2|HEART|It pumps your blood|It beats about 100,000 times a day.
2|FINGER|You have one for a ring|Most of the muscles that bend it are in your forearm.
2|BRAIN|You think with it|It uses about a fifth of all your energy.
2|GOOSEBUMPS|Tiny bumps on your skin when you are cold|Left over from ancestors who could fluff up thick fur.
2|SNEEZE|People say bless you after it|Your eyes nearly always close when you do this.
2|MUSCLE|It grows when you lift weights|You use more than 40 of these just in your face and head.
3|KNEECAP|Small bone in the middle of your leg|Babies are born with soft ones that turn to bone later.
3|THUMB|You hold it up to say yes|It has two bones. Each of your other fingers has three.
3|ELBOW|Your arm bends here|The funny bone is not a bone. It is a nerve.
3|LIVER|Organ that cleans your blood|It can grow back after a large part is removed.
3|ENAMEL|Hard white coating in your mouth|The hardest thing in your body, and it covers your teeth.
3|HICCUP|Sudden jump in your chest with a funny sound|One man had this for 68 years, from 1922 to 1990.
3|CORNEA|Clear front window of the eye|It has no blood. It takes its oxygen straight from the air.
3|EYEBROW|Strip of hair on your face that you can raise|It helps to keep sweat out of your eyes.
3|SKIN|It covers you from head to toe|The largest organ you have.`,
"Space": `
1|ASTRONAUT|Someone who travels into space|In space, a person's spine stretches and they get taller.
1|TELESCOPE|You look at the stars through it|It looks into the past, because old light takes time to reach us.
1|SATURN|Planet with the famous rings|It is less dense than water.
1|SATELLITE|It circles a planet, and some send TV signals|The Moon is the only natural one that Earth has.
2|JUPITER|Biggest planet|Its Great Red Spot is a storm wider than the Earth.
2|MERCURY|Planet closest to the Sun|A year here lasts only 88 days.
2|NEPTUNE|Blue planet, farthest from the Sun|One year here is about 165 years on Earth.
2|ECLIPSE|When the Moon blocks out the Sun|The Sun is 400 times wider than the Moon, and about 400 times farther.
2|ASTEROID|Big space rock going around the Sun|One about 10 kilometres wide helped to end the dinosaurs.
2|GRAVITY|It pulls everything down|On the Moon you would weigh one sixth of what you weigh now.
2|SUNLIGHT|It brightens the day and dries your washing|It takes about eight minutes to reach you.
2|MOONWALK|Michael Jackson's famous dance move|Between 1969 and 1972, twelve people did this.
2|CONSTELLATION|Group of stars that makes a picture|There are 88 official ones in the sky.
2|GALAXY|Huge family of stars, like the Milky Way|Ours has at least 100 billion stars.
2|BLACK HOLE|It swallows everything that comes too close|Not even light can get out.
3|ROCKET|It blasts off after a countdown|To escape the Earth it must reach about 11 kilometres a second.
3|VENUS|Hottest planet, named after a goddess of love|Its day is longer than its year.
3|URANUS|Seventh planet from the Sun|It spins lying on its side.
3|PLUTO|It used to be called the ninth planet|It is smaller than our Moon.
3|COMET|Icy visitor with a long bright tail|Its glowing gas tail always points away from the Sun.
3|ORBIT|The path a planet takes around the Sun|The space station does this around the Earth about 16 times a day.`,
"Things": `
1|TELEPHONE|You ring people with it|Its inventor wanted people to answer it with the word ahoy.
1|TYPEWRITER|Office machine used before computers|You can spell this word using only the top row of the keyboard.
1|PARACHUTE|It lets you jump from a plane and land safely|In 1797 a man tested one over Paris by cutting himself loose from a balloon.
1|TOOTHBRUSH|You use it morning and night|Early ones in China had bristles made of pig hair.
1|UMBRELLA|You open it when it rains|Its name comes from the Latin word for shade, not rain.
1|MICROWAVE|It heats up your food in a minute|The idea came when a radar set melted a sweet bar in a man's pocket.
2|PENCIL|You write with it and sharpen it|There is no lead in it. The dark part is graphite.
2|ERASER|It rubs out mistakes|Before rubber ones, people used bread.
2|LIGHTER|Small flame you carry in your pocket|It was invented before the friction match.
2|BICYCLE|Two wheels and pedals|The Wright brothers repaired and sold these before they built a plane.
2|CAMERA|It takes your picture|The oldest surviving photograph needed hours of light, maybe days.
2|BLUETOOTH|It joins your phone to a speaker without a wire|It is named after a Viking king.
2|COMPASS|Its needle points north|The magnetic kind was first made in China.
2|CHESSBOARD|Kings, queens and pawns stand on it|Count squares of every size and there are 204, not 64.
3|PIANO|Big instrument with black and white keys|It has 88 keys, but more than 200 strings.
3|SAXOPHONE|Shiny brass instrument loved in jazz|It is named after its inventor, Adolphe Sax.
3|DICE|You throw them in a board game|Opposite sides always add up to seven.
3|JIGSAW|A picture in pieces|Early ones were maps cut up to teach geography.
3|EMOJI|Little face you send in a message|The word is Japanese for picture character. It does not come from emotion.
3|DENIM|Blue cloth that jeans are made of|The name comes from the French town of Nimes.
3|WEBCAM|Small video eye on a laptop|The first one watched a coffee pot.
3|ROBOT|Machine that does work by itself|The word comes from a Czech word for forced work.`
};
