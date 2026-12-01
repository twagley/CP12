//	Drapak and Wagley's FINGER-SAVER (r) pre-typed arrays of objects
//
//	Choose ONE of the four options:
//		1) Make your array of objects ( minimum of four objects )
//		2) goaliesArr
//		3) albumsArr
//		4) videoGamesArr

// 	Use one of these to create an initialization function, like this:
/*

//INIT: set up the array of dwarf objects
var createDwarfArray = function () {
	console.log( 'in createDwarfArray...' );
	
	var dwarfArr = [
		{
			rank:			1,
			name:			"Grumpy",
			from:			"Snow White and the Seven Dwarves",
			src:			"http://pngimg.com/uploads/dwarf/dwarf_PNG61.png",
			awesomeness:	2
		},
		{
			rank:			2,
			name:			"Gimli",
			from:			"Lord of the Rings",
			src:			"https://upload.wikimedia.org/wikipedia/commons/3/38/Gimli.png",
			awesomeness:	100
		},
		{
			rank:			3,
			name:			"Pluto",
			from:			"It's a dwarf planet - not a real planet!",
			src:			"https://upload.wikimedia.org/wikipedia/commons/d/d3/" 
								+ "Global_LORRI_mosaic_of_Pluto_in_true_colour.jpg",
			awesomeness:	95
		},
	];
	
	// use the dwarfArr.push() to add another dwarf object next:
	
	// return the completed dwarfArr out of the function
	return dwarfArr
}


*/


//INIT: create an array of awesome goalies
// (updated 2026)
var goaliesArr = [
  {
    "name": "Connor Hellebuyck",
    "team": "Winnipeg Jets",
    "savePercentage": 0.916,
    "goalsAgainstAverage": 2.59,
    "triviaFact": "He was drafted in the 5th round (130th overall) in 2012 while playing for the Odessa Jackalopes of the NAHL, before going on to win multiple Vezina Trophies."
  },
  {
    "name": "Andrei Vasilevskiy",
    "team": "Tampa Bay Lightning",
    "savePercentage": 0.916,
    "goalsAgainstAverage": 2.51,
    "triviaFact": "Nicknamed 'The Big Cat,' he recorded a shutout in five consecutive series-clinching playoff games between 2020 and 2021."
  },
  {
    "name": "Igor Shesterkin",
    "team": "New York Rangers",
    "savePercentage": 0.917,
    "goalsAgainstAverage": 2.51,
    "triviaFact": "Before coming to North America, he won the KHL Gagarin Cup twice with SKA Saint Petersburg and Olympic gold with the Olympic Athletes from Russia in 2018."
  },
  {
    "name": "Ilya Sorokin",
    "team": "New York Islanders",
    "savePercentage": 0.914,
    "goalsAgainstAverage": 2.62,
    "triviaFact": "He was drafted in the same 2014 NHL Draft class as longtime friend and cross-town rival Igor Shesterkin, selected just 40 picks earlier."
  },
  {
    "name": "Juuse Saros",
    "team": "Nashville Predators",
    "savePercentage": 0.912,
    "goalsAgainstAverage": 2.74,
    "triviaFact": "Listed at 5'11\", he is one of the shortest starting goaltenders in the modern NHL era, defying the league's trend toward towering netminders."
  },
  {
    "name": "Sergei Bobrovsky",
    "team": "Florida Panthers",
    "savePercentage": 0.910,
    "goalsAgainstAverage": 2.64,
    "triviaFact": "He went undrafted into the NHL and broke into the league with the Philadelphia Flyers in 2010 before winning two Vezina Trophies with Columbus and a Stanley Cup with Florida."
  },
  {
    "name": "Jake Oettinger",
    "team": "Dallas Stars",
    "savePercentage": 0.910,
    "goalsAgainstAverage": 2.53,
    "triviaFact": "In Game 7 of the 2022 First Round against Calgary, he made 64 saves—the second-most in a Game 7 in NHL history—in an overtime loss."
  },
  {
    "name": "Marc-André Fleury",
    "team": "Minnesota Wild",
    "savePercentage": 0.911,
    "goalsAgainstAverage": 2.68,
    "triviaFact": "Known for his love of pranks, he once famously hid inside an equipment bag to scare teammates and routinely thanks his goalposts with a pat after they stop a puck."
  }

	
	// now add two of your favourite goalies:
	// 9. Your favourite goalie, from your favourite team				<-- add to the end of goaliesArr
	// 10. Another goalie, maybe from another league because why not?	<-- use .push() to add to goaliesArr

];

//INIT: create an array of objects of the best selling albums of all time (updated 2026)
//from: https://en.wikipedia.org/wiki/List_of_best-selling_albums
var albumsArr = [
	{
		rank:				1,
		artist:				"Michael Jackson",
		album:				"Thriller",
		year:				1982,
		genre:				"Pop, rock, R&amp;B",
		certifiedCopies:	51.4
	},
	{
		rank:				2,
		artist:				"Eagles",
		album:				"Their Greatest Hits (1971–1975)",
		year:				1976,
		genre:				"Country rock, soft rock, folk rock",
		certifiedCopies:	43.2
	},
	{
		rank:				3,
		artist:				"Eagles",
		album:				"Hotel California",
		year:				1976,
		genre:				"Soft rock",
		certifiedCopies:	33.8
	},
	{
		rank:				4,
		artist:				"AC/DC",
		album:				"Back in Black",
		year:				1980,
		genre:				"Hard rock",
		certifiedCopies:	31.2
	},
	{
		rank:				5,
		artist:				"Shania Twain",
		album:				"Come On Over",
		year:				1997,
		genre:				"Country, pop",
		certifiedCopies:	30.7
	},
	{
		rank:				6,
		artist:				"Fleetwood Mac",
		album:				"Rumours",
		year:				1977,
		genre:				"Soft Rock",
		certifiedCopies:	30.3
		
	},
	{
		rank:				7,
		artist:				"Whitney Houston / Various artists",
		album:				"The Bodyguard",
		year:				1992,
		genre:				"R&B, soul, pop, soundtrack",
		certifiedCopies:	29.7
	},
	{
		rank:				8,
		artist:				"Pink Floyd",
		album:				"The Dark Side of the Moon",
		year:				1973,
		genre:				"Progressive rock",
		certifiedCopies:	25.7
	},
	
	//now add at least two remaining albums:
	//Bee Gees 	<-- add to the end of albumsArr
	//Meat Loaf	<-- use .push() to add to albumsArr
];

//INIT: create an array of objects for the best-selling video games of all time (Updated 2026)
//from: https://en.wikipedia.org/wiki/List_of_best-selling_video_games
var videoGamesArr = [
	{
		rank:			1,
		title:			"Tetris",
		sales:			520, 
		platforms:		"Multi-platform",
		releaseDate:	"1984",
		developer:		"Elektronorgtechnica"
	},
	{
		rank:			2,
		title:			"Minecraft",
		sales:			425, 
		platforms:		"Multi-platform",
		releaseDate:	"2011",
		developer:		"Mojang"
	},
	{
		rank:			3,
		title:			"Grand Theft Auto V",
		sales:			235, 
		platforms:		"Multi-platform",
		releaseDate:	"2013",
		developer:		"Rockstar Games"
	},
	{
		rank:			4,
		title:			"Read Dead Redemption 2",
		sales:			89, 
		platforms:		"Multi-platform",
		releaseDate:	"2018",
		developer:		"Rockstar Games"
	},
	{
		rank:			5,
		title:			"Wii Sports",
		sales:			82.9, 
		platforms:		"Wii",
		releaseDate:	"2006",
		developer:		"Nintendo"
	},
	{
		rank:			6,
		title:			"Mario Kart 8 / Deluxe",
		sales:			80.46, 
		platforms:		"Wii U / Switch",
		releaseDate:	"2014",
		developer:		"Nintendo"
	},
	{
		rank:			7,
		title:			"PlayerUnknown's Battlegrounds",
		sales:			75, 
		platforms:		"Multi-platform",
		releaseDate:	"2017",
		developer:		"Krafton"
	},
	{
		rank:			8,
		title:			"Terraria",
		sales:			70, 
		platforms:		"Multi-platform",
		releaseDate:	"2011",
		developer:		"Re-Logic / 505 Games"
	},
	{
		rank:			9,
		title:			"The Elder Scrolls V: Skyrim",
		sales:			65, 
		platforms:		"Multi-platform",
		releaseDate:	"2011",
		developer:		"Bethesda Softworks"
	},
		{
		rank:			10,
		title:			"The Witcher 3: Wild Hunt",
		sales:			65, 
		platforms:		"Multi-platform",
		releaseDate:	"2015",
		developer:		"CD Projekt"
	},
	
	
	// now add at least two more:
	// Super Mario Bros.	 	<-- add to the end of videoGamesArr
	// Human: Fall Flat			<-- use .push() to add to videoGamesArr
];