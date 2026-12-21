/* The words. Each line is: level | word | one interesting line about it.
   Level 1 is easiest, 3 is hardest. To add a word, copy a line and change it. Use capital letters. */
const WORDS = {
"Zimbabwe": `
1|VICTORIA FALLS|On clear full-moon nights you can see a rainbow here in the dark.
1|GREAT ZIMBABWE|Its huge stone walls were built without any mortar.
1|HARARE|It was called Salisbury until April 1982.
1|JACARANDA|Harare's purple October tree first came from South America.
1|ZAMBEZI|It carries its water all the way to the Indian Ocean.
2|KARIBA|By volume, this is the largest man-made lake in the world.
2|BULAWAYO|Zimbabwe's second city is nicknamed the City of Kings.
2|LIMPOPO|This river marks the border with South Africa.
2|MUTARE|The whole town was moved in 1896 to be nearer the railway.
2|MASVINGO|It is the nearest city to Great Zimbabwe.
2|TRILLION|Zimbabwe once printed a 100 trillion dollar note.
2|FLAME LILY|The national flower is beautiful, and every part of it is poisonous.
3|NYANGANI|The highest mountain in the country, at 2,592 metres.
3|MATOBO|These hills have more than 3,000 known rock art sites.
3|CHIMANIMANI|These mountains run along the border with Mozambique.
3|HWANGE|The biggest national park in the country, about 14,600 square kilometres.
3|GONAREZHOU|This park's name means the place of elephants.
3|MANA POOLS|It is named after four pools left behind by the Zambezi.
3|GREAT DYKE|A ridge about 550 kilometres long. Astronauts can see it from space.
3|MBIRA|In 2020 UNESCO listed making and playing it as world heritage.
3|SOAPSTONE|The famous Zimbabwe Birds were carved from this soft rock.
3|MSASA|Its new leaves come out red, then turn green.`,
"Animals": `
1|ELEPHANT|A calf grows inside its mother for nearly two years.
1|GIRAFFE|It has seven neck bones, the same number as you.
1|CROCODILE|It cannot stick its tongue out.
1|OCTOPUS|It has three hearts and blue blood.
1|OSTRICH|Its eye is bigger than its brain.
1|TORTOISE|One named Jonathan is thought to have hatched around 1832.
1|KANGAROO|A newborn is only about the size of a jellybean.
1|FLAMINGO|It hatches grey. Its food slowly turns it pink.
1|BUTTERFLY|It tastes with its feet.
1|DOLPHIN|It sleeps with half of its brain at a time.
2|MOSQUITO|It is tiny, but it kills more people than any other animal on Earth.
2|CHEETAH|This big cat chirps like a bird, and it purrs.
2|PANGOLIN|The only mammal covered in scales.
2|HIPPOPOTAMUS|Its name is Greek for river horse.
2|CHAMELEON|Each eye can look in a different direction.
2|PORCUPINE|It cannot shoot its quills. They come off when something touches them.
2|MEERKAT|Adults teach their young how to handle scorpions.
2|ZEBRA|No two have exactly the same stripes.
2|WARTHOG|It is named after the bumps on its face.
3|WOMBAT|Its droppings are shaped like cubes.
3|HYENA|In a spotted hyena clan, the females are in charge.
3|JELLYFISH|It has no brain and no heart.
3|OKAPI|It has striped legs like a zebra, but its closest relative is the giraffe.
3|AARDVARK|Its name means earth pig in Afrikaans.`,
"Places": `
1|AUSTRALIA|It is wider than the Moon.
1|CANADA|It has the longest coastline of any country.
1|GREENLAND|The largest island in the world.
1|SAHARA|This desert is bigger than Australia.
1|MOUNT EVEREST|It is still growing by a few millimetres every year.
1|MADAGASCAR|The original home of every kind of lemur.
1|ANTARCTICA|It is covered in ice, and it is the biggest desert on Earth.
2|KILIMANJARO|Africa's highest mountain has ice on top, close to the equator.
2|EGYPT|Its neighbour Sudan has more ancient pyramids than it does.
2|ICELAND|It has no standing army.
2|VENICE|It stands on more than 100 small islands joined by hundreds of bridges.
2|BRAZIL|France's longest land border is with this country, in South America.
2|LESOTHO|It is completely surrounded by one other country.
2|NAIROBI|Wild lions live in a park about 7 kilometres from its city centre.
2|ISTANBUL|One city, two continents: part is in Europe and part is in Asia.
2|VATICAN CITY|The smallest country in the world.
2|ETHIOPIA|Its calendar has 13 months.
3|NEPAL|The only country whose flag does not have four sides.
3|JAPAN|A recount in 2023 found it has 14,125 islands.
3|MAURITIUS|The dodo lived here and nowhere else.
3|NAMIBIA|Its desert may be the oldest in the world.`,
"Food": `
1|WATERMELON|More than nine tenths of it is water.
1|BANANA|To a botanist, this is a berry.
1|STRAWBERRY|To a botanist, this is not a berry. A banana is.
1|PINEAPPLE|The plant can grow for more than a year before it even flowers.
1|CHOCOLATE|The Aztecs used cocoa beans as money.
1|TOMATO|It is a fruit, and to a botanist it is also a berry.
1|MUSHROOM|It is more closely related to animals than to plants.
2|AVOCADO|It does not ripen on the tree, only after it is picked.
2|CARROT|Before orange ones took over, many were purple.
2|PEANUT|It is not a nut. It is related to beans and grows underground.
2|POPCORN|It pops when the water inside the grain turns to steam.
2|CUCUMBER|About 95 percent of it is water.
2|COFFEE|The bean is really the seed of a small red fruit.
2|HONEY|Kept sealed, it can last for years without going bad.
2|SANDWICH|It is named after an English earl.
3|SADZA|Thick maize-meal porridge, eaten all over Zimbabwe.
3|CASHEW|It grows hanging from the bottom of a fruit.
3|VANILLA|The flavour comes from the pod of an orchid.
3|SAFFRON|This costly spice is picked by hand from crocus flowers.
3|GINGER|The part we eat is an underground stem, not a root.
3|CHILLI|Birds cannot feel its burn, so they spread its seeds.
3|MAIZE|A cob nearly always has an even number of rows.
3|CHEDDAR|This cheese is named after a village in England.`,
"Nature": `
1|LIGHTNING|It is about five times hotter than the surface of the Sun.
1|RAINBOW|Seen from high in the air, it can be a full circle.
1|SUNFLOWER|Young ones turn during the day to follow the Sun.
1|VOLCANO|The word comes from Vulcan, the Roman god of fire.
1|WATERFALL|The world's highest, Angel Falls, drops 979 metres.
1|THUNDER|It is the sound of air suddenly heated by lightning.
1|EARTHQUAKE|About 500,000 a year can be measured. Most are too small to feel.
2|DIAMOND|It is made of carbon, just like the graphite in a pencil.
2|BAMBOO|Some kinds can grow about 90 centimetres in one day.
2|CACTUS|Its spines are really leaves.
2|TORNADO|North of the equator, most of them spin anticlockwise.
2|SNOWFLAKE|It nearly always has six sides or six arms.
2|HURRICANE|A cyclone and a typhoon are the same kind of storm.
2|QUICKSAND|You float in it, so a person cannot sink all the way under.
3|BAOBAB|A big one can hold more than 100,000 litres of water.
3|AVALANCHE|The fastest ones race downhill at over 300 kilometres an hour.
3|GLACIER|Ice like this holds about 69 percent of the world's fresh water.
3|TSUNAMI|Out in the deep ocean it can travel as fast as a jet plane.
3|PETRICHOR|The name for the smell of rain on dry ground.`,
"The body": `
1|SKELETON|A baby has more bones than an adult.
1|TONGUE|Every part of it can taste sweet, sour, salty and bitter.
1|STOMACH|It keeps making a new lining so that it does not digest itself.
1|FINGERPRINT|Even identical twins have different ones.
1|SHOULDER|The joint that can move in the most directions.
2|HEART|It beats about 100,000 times a day.
2|FINGER|Most of the muscles that bend it are in your forearm.
2|BRAIN|It uses about a fifth of all your energy.
2|GOOSEBUMPS|Left over from ancestors who could fluff up thick fur.
2|SNEEZE|Your eyes nearly always close when you do this.
2|MUSCLE|You use more than 40 of these just in your face and head.
3|KNEECAP|Babies are born with soft ones that turn to bone later.
3|THUMB|It has two bones. Each of your other fingers has three.
3|ELBOW|The funny bone is not a bone. It is a nerve.
3|LIVER|It can grow back after a large part is removed.
3|ENAMEL|The hardest thing in your body, and it covers your teeth.
3|HICCUP|One man had this for 68 years, from 1922 to 1990.
3|CORNEA|It has no blood. It takes its oxygen straight from the air.
3|EYEBROW|It helps to keep sweat out of your eyes.
3|SKIN|The largest organ you have.`,
"Space": `
1|ASTRONAUT|In space, a person's spine stretches and they get taller.
1|TELESCOPE|It looks into the past, because old light takes time to reach us.
1|SATURN|It is less dense than water.
1|SATELLITE|The Moon is the only natural one that Earth has.
2|JUPITER|Its Great Red Spot is a storm wider than the Earth.
2|MERCURY|A year here lasts only 88 days.
2|NEPTUNE|One year here is about 165 years on Earth.
2|ECLIPSE|The Sun is 400 times wider than the Moon, and about 400 times farther.
2|ASTEROID|One about 10 kilometres wide helped to end the dinosaurs.
2|GRAVITY|On the Moon you would weigh one sixth of what you weigh now.
2|SUNLIGHT|It takes about eight minutes to reach you.
2|MOONWALK|Between 1969 and 1972, twelve people did this.
2|CONSTELLATION|There are 88 official ones in the sky.
2|GALAXY|Ours has at least 100 billion stars.
2|BLACK HOLE|Not even light can get out.
3|ROCKET|To escape the Earth it must reach about 11 kilometres a second.
3|VENUS|Its day is longer than its year.
3|URANUS|It spins lying on its side.
3|PLUTO|It is smaller than our Moon.
3|COMET|Its glowing gas tail always points away from the Sun.
3|ORBIT|The space station does this around the Earth about 16 times a day.`,
"Things": `
1|TELEPHONE|Its inventor wanted people to answer it with the word ahoy.
1|TYPEWRITER|You can spell this word using only the top row of the keyboard.
1|PARACHUTE|In 1797 a man tested one over Paris by cutting himself loose from a balloon.
1|TOOTHBRUSH|Early ones in China had bristles made of pig hair.
1|UMBRELLA|Its name comes from the Latin word for shade, not rain.
1|MICROWAVE|The idea came when a radar set melted a sweet bar in a man's pocket.
2|PENCIL|There is no lead in it. The dark part is graphite.
2|ERASER|Before rubber ones, people used bread.
2|LIGHTER|It was invented before the friction match.
2|BICYCLE|The Wright brothers repaired and sold these before they built a plane.
2|CAMERA|The oldest surviving photograph needed hours of light, maybe days.
2|BLUETOOTH|It is named after a Viking king.
2|COMPASS|The magnetic kind was first made in China.
2|CHESSBOARD|Count squares of every size and there are 204, not 64.
3|PIANO|It has 88 keys, but more than 200 strings.
3|SAXOPHONE|It is named after its inventor, Adolphe Sax.
3|DICE|Opposite sides always add up to seven.
3|JIGSAW|Early ones were maps cut up to teach geography.
3|EMOJI|The word is Japanese for picture character. It does not come from emotion.
3|DENIM|The name comes from the French town of Nimes.
3|WEBCAM|The first one watched a coffee pot.
3|ROBOT|The word comes from a Czech word for forced work.`
};
