/* What the computer writes, and the clues. For each letter there are four lines:
   names, places, animals, things. After = comes the clue for that word (optional).
   To add a word, put a comma and type it. */
const WORDS = {
A: `Alice=She fell down a rabbit hole into Wonderland, Anesu, Andrew, Agnes, Abigail
Australia=The country where kangaroos live, Angola=Its capital is Luanda, Algeria, Athens, Accra
Ant=Tiny, and always marching in a line, Antelope=Graceful animal with horns that runs from lions, Ape, Aardvark, Alligator
Apple=The fruit that keeps the doctor away, Axe=You chop wood with it, Arrow, Apron, Armchair`,
B: `Bob=First name of the reggae singer Marley, Blessing, Brian, Beauty, Brenda
Botswana=Zimbabwe's neighbour with the Okavango Delta, Bulawayo=Zimbabwe's second city, Brazil, Berlin, Beira, Beitbridge
Baboon=Cheeky monkey with a face like a dog, Buffalo=Big and horned, one of the Big Five, Bat, Bear, Bee
Bucket=You carry water in it, Bed=You sleep on it, Ball, Basket, Bottle, Broom`,
C: `Charles=The name of Britain's king, Chipo, Catherine, Clive, Caroline
China=Country with a very long wall, Cairo=Egyptian city near the pyramids, Chinhoyi, Canada, Chegutu
Cow=It gives us milk, Camel=Desert animal with a hump, Cat, Crocodile, Chicken
Cup=You drink tea from it, Chair=You sit on it, Candle, Comb, Clock`,
D: `David=He beat Goliath with a stone, Daniel, Dorcas, Diana, Douglas
Durban=South African city with famous beaches, Dubai=City with the world's tallest building, Denmark, Dakar, Dar es Salaam
Dog=It barks and guards the house, Donkey=It has long ears and carries loads, Duck, Deer, Dove
Door=You knock on it, Drum=You beat it to make music, Desk, Dress, Dish`,
E: `Elizabeth=She was Britain's queen for 70 years, Esther, Emmanuel, Edward, Eunice
Egypt=Country famous for its pyramids, England=London is its capital, Ethiopia, Eswatini, Edinburgh
Elephant=Huge, with a trunk, Eagle=Bird of prey with very sharp eyes, Eel, Eland, Earthworm
Egg=A hen lays it, Envelope=A letter goes inside it, Engine, Earring, Eraser`,
F: `Francis=Name of the pope who came from Argentina, Farai, Faith, Fiona, Fred
France=Country with the Eiffel Tower, Finland=Cold country where Nokia began, Florida, Florence, Fiji
Fish=It swims and has gills, Frog=It croaks and jumps, Fox, Flamingo, Fly
Fork=You eat with it, next to the knife, Fan=It keeps you cool, Fridge, Flag, Flute`,
G: `George=He fought the dragon and became a saint, Grace, Gift, Gladys, Gloria
Ghana=Accra is its capital, Gweru=City in the Midlands of Zimbabwe, Germany, Greece, Geneva, Gokwe
Goat=Farm animal that will eat almost anything, Giraffe=It has the longest neck of all, Gorilla, Goose, Gazelle
Guitar=You play its strings, Gate=You open it to drive into the yard, Glass, Glove, Globe`,
H: `Harry=First name of the boy wizard Potter, Henry, Hope, Hilda, Hazel
Harare=The capital of Zimbabwe, Hungary=Country whose name sounds like you need food, Hwange, Havana, Hong Kong
Horse=You can ride it, and it gallops, Hyena=It sounds as if it is laughing, Hippo, Hen, Hare
Hat=You wear it on your head, Hammer=It hits nails, House, Hoe, Helmet`,
I: `Isaac=First name of Newton, who thought about a falling apple, Irene, Ian, Innocent, Isabel
India=Country with the Taj Mahal, Italy=Country shaped like a boot, Iran, Ireland, Istanbul
Impala=Antelope that leaps high, seen in most game parks, Iguana=Large lizard, often green, Insect, Ibis
Iron=It takes the creases out of clothes, Ink=A pen is no use without it, Ice, Igloo`,
J: `Joseph=He had a coat of many colours, John, James, Joyce, Janet
Japan=Tokyo is its capital, Johannesburg=The biggest city in South Africa, Jamaica, Jakarta, Jordan
Jackal=Wild animal like a small dog that scavenges, Jaguar=Spotted big cat of South America, Jellyfish, Jackrabbit
Jug=You pour water from it, Jacket=You wear it when it is cold, Jar, Jeans, Jersey`,
K: `Kate=First name of Winslet, who was in Titanic, Kudzai, Kevin, Karen, Kelvin
Kenya=Nairobi is its capital, Kariba=Zimbabwean town beside a huge lake, Kwekwe, Kampala, Kadoma, Kigali
Kangaroo=It hops, and keeps its baby in a pouch, Kudu=Antelope with long twisted horns, Kingfisher, Koala
Key=It opens a lock, Knife=You cut with it, Kettle, Kite, Keyboard`,
L: `Leo=Short name of the footballer Messi, Linda, Lloyd, Lucy, Lovemore
London=City where you find Big Ben, Lusaka=The capital of Zambia, Lesotho, Lagos, Lisbon
Lion=The king of the jungle, Leopard=Spotted cat that pulls its food up a tree, Lizard, Lamb, Lobster
Lamp=It gives you light, Ladder=You climb it to reach the roof, Leaf, Lock, Laptop`,
M: `Moses=He led his people through the Red Sea, Mary, Michael, Memory, Martha
Mutare=Zimbabwean city close to Mozambique, Mozambique=Zimbabwe's neighbour on the sea, Masvingo, Malawi, Madrid, Moscow
Monkey=It swings in trees and steals your food, Mouse=Cats love to chase it, Mosquito, Mole, Meerkat
Mirror=You see yourself in it, Mug=It is bigger than a cup, for hot tea, Map, Mat, Mattress`,
N: `Nelson=First name of Mandela, Nyasha, Nancy, Ngoni, Naomi
Nigeria=The country with the most people in Africa, Namibia=Windhoek is its capital, Nairobi, Norway, New York
Nightingale=Small bird famous for its singing, Newt=Small water animal shaped like a lizard, Nyala
Needle=You sew with it, Nail=A hammer hits it, Net, Necklace, Newspaper`,
O: `Oscar=A film star hopes to win one, Oliver, Olivia, Owen, Olga
Oslo=The capital of Norway, Ottawa=The capital of Canada, Oman, Oxford, Orlando
Owl=It hoots and hunts at night, Ostrich=The biggest bird in the world, Octopus, Otter, Ox
Orange=A fruit that is also a colour, Oven=You bake bread in it, Onion, Oar`,
P: `Peter=He walked on water, then began to sink, Patience, Paul, Precious, Prince
Paris=The capital of France, Pretoria=South African capital full of jacaranda trees, Poland, Portugal, Peru, Perth
Pig=Farm animal that gives us bacon, Penguin=Black and white bird that cannot fly, Parrot, Python, Peacock
Pot=You cook sadza in it, Pillow=You rest your head on it in bed, Pen, Plate, Phone`,
R: `Ruth=In the Bible, she stayed with Naomi, Rudo, Robert, Rose, Richard
Rome=City with the Colosseum, Russia=The biggest country in the world, Rwanda, Rusape, Rio de Janeiro
Rabbit=It hops and has long ears, Rhino=It has a horn on its nose, Rat, Rooster, Robin
Ring=You wear it on a finger, Radio=You listen to the news on it, Rope, Ruler, Rake`,
S: `Simon=In the children's game, you do what he says, Sarah, Stella, Samuel, Sibongile
Spain=Madrid is its capital, Sydney=Australian city with a famous opera house, Singapore, Sweden, Shurugwi, Senegal
Snake=It has no legs, Sheep=It gives us wool, Spider, Shark, Squirrel
Spoon=You eat soup with it, Shoe=You wear it on your foot, Soap, Scissors, Shirt`,
T: `Thomas=The disciple who doubted, Tendai, Tatenda, Tracy, Themba
Tanzania=Country where Kilimanjaro stands, Tokyo=The capital of Japan, Turkey, Toronto, Togo
Tiger=The big cat with stripes, Tortoise=Slow, and carries its house on its back, Toad, Tick, Termite
Table=You put your plate on it, Towel=You dry yourself with it, Torch, Television, Tent`,
V: `Victor=It means the one who wins, Vimbai, Violet, Vincent, Vivian
Victoria Falls=The smoke that thunders, Venice=Italian city with canals for streets, Vienna, Vietnam, Venezuela
Vulture=Big bird that feeds on dead animals, Viper=A venomous snake, Vole
Vase=You put flowers in it, Van=Bigger than a car, for carrying goods, Violin, Vest`,
W: `William=First name of Shakespeare, Wendy, Walter, Winnie, Wilson
Windhoek=The capital of Namibia, Washington=City with the White House, Wales, Warsaw, Wellington
Whale=The biggest animal in the sea, Wolf=It howls at the moon, Warthog, Wasp, Worm
Watch=You wear it to tell the time, Wheel=A car has four of these, Window, Wallet, Whistle`,
Z: `Zinedine=First name of the French footballer Zidane, Zodwa, Zanele, Zachary, Zoe
Zambia=Country on the other side of Victoria Falls, Zanzibar=Island of spices off Tanzania, Zvishavane, Zurich, Zagreb, Zaka
Zebra=It looks like a horse in striped pyjamas, Zebu=A kind of cow with a hump
Zip=It closes your trousers, Zinc=Metal used on roofs`
};
