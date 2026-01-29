(function (lib, img, cjs, ss) {

var p; // shortcut to reference prototypes
lib.webFontTxtFilters = {}; 
var rect; // used to reference frame bounds

// library properties:
lib.properties = {
	width: 800,
	height: 600,
	fps: 32,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"library/images/ariel_body.png", id:"ariel_body"},
		{src:"library/images/elsa_body.png", id:"elsa_body"},
		{src:"library/images/mulan_body.png", id:"mulan_body"},
		{src:"library/images/tiana_body.png", id:"tiana_body"},
		{src:"library/images/storage_atlas_.png", id:"storage_atlas_"},
		{src:"library/images/storage_atlas_2.png", id:"storage_atlas_2"},
		{src:"library/images/storage_atlas_3.png", id:"storage_atlas_3"},
		{src:"library/images/storage_atlas_4.png", id:"storage_atlas_4"},
		{src:"library/images/storage_atlas_5.png", id:"storage_atlas_5"},
		{src:"library/images/storage_atlas_6.png", id:"storage_atlas_6"},
		{src:"library/images/storage_atlas_7.png", id:"storage_atlas_7"},
		{src:"library/images/storage_atlas_8.png", id:"storage_atlas_8"},
		{src:"library/images/storage_atlas_9.png", id:"storage_atlas_9"},
		{src:"library/images/storage_atlas_10.png", id:"storage_atlas_10"},
		{src:"library/images/storage_atlas_11.png", id:"storage_atlas_11"},
		{src:"library/images/storage_atlas_12.png", id:"storage_atlas_12"},
		{src:"library/images/storage_atlas_13.png", id:"storage_atlas_13"},
		{src:"library/images/storage_atlas_14.png", id:"storage_atlas_14"},
		{src:"library/images/storage_atlas_15.png", id:"storage_atlas_15"},
		{src:"library/images/storage_atlas_16.png", id:"storage_atlas_16"},
		{src:"library/images/storage_atlas_17.png", id:"storage_atlas_17"},
		{src:"library/images/storage_atlas_18.png", id:"storage_atlas_18"},
		{src:"library/images/storage_atlas_19.png", id:"storage_atlas_19"},
		{src:"library/images/storage_atlas_20.png", id:"storage_atlas_20"},
		{src:"library/images/storage_atlas_21.png", id:"storage_atlas_21"},
		{src:"library/images/storage_atlas_22.png", id:"storage_atlas_22"},
		{src:"library/images/storage_atlas_23.png", id:"storage_atlas_23"},
		{src:"library/images/storage_atlas_24.png", id:"storage_atlas_24"},
		{src:"library/images/storage_atlas_25.png", id:"storage_atlas_25"},
		{src:"library/images/storage_atlas_26.png", id:"storage_atlas_26"},
		{src:"library/images/storage_atlas_27.png", id:"storage_atlas_27"}
	]
};



lib.ssMetadata = [
		{name:"storage_atlas_", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_2", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_3", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_4", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_5", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_6", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_7", frames: [[0,0,580,580]]},
		{name:"storage_atlas_8", frames: [[0,0,1200,200]]},
		{name:"storage_atlas_9", frames: [[430,0,420,420],[0,0,428,500]]},
		{name:"storage_atlas_10", frames: [[0,0,420,420],[422,0,500,300],[924,0,270,388]]},
		{name:"storage_atlas_11", frames: [[272,0,214,447],[0,0,270,388],[488,0,580,160],[488,162,580,160],[488,324,580,160]]},
		{name:"storage_atlas_12", frames: [[302,0,206,446],[0,310,280,280],[753,0,280,280],[753,282,280,280],[0,0,300,308],[510,0,241,376]]},
		{name:"storage_atlas_13", frames: [[846,0,181,427],[0,0,280,280],[0,282,280,280],[282,0,280,280],[282,282,280,280],[564,0,280,280]]},
		{name:"storage_atlas_14", frames: [[644,0,150,500],[796,257,209,329],[322,242,209,335],[796,0,270,255],[0,0,320,240],[0,242,320,240],[322,0,320,240]]},
		{name:"storage_atlas_15", frames: [[978,0,192,336],[170,182,189,351],[361,182,189,351],[0,0,380,180],[0,182,168,403],[819,0,157,419],[552,0,265,250],[552,252,256,256]]},
		{name:"storage_atlas_16", frames: [[0,0,180,353],[894,0,190,320],[182,0,160,396],[344,0,261,242],[739,0,153,400],[344,244,197,320],[543,244,194,320]]},
		{name:"storage_atlas_17", frames: [[996,0,147,357],[0,0,190,320],[859,0,135,390],[192,0,145,418],[666,316,191,282],[482,0,191,288],[482,290,182,301],[675,0,173,314],[339,0,141,400]]},
		{name:"storage_atlas_18", frames: [[157,0,157,292],[0,0,155,337],[201,294,157,288],[622,0,139,311],[0,339,199,261],[763,0,129,334],[360,0,129,342],[1025,0,129,332],[491,0,129,342],[894,0,129,333]]},
		{name:"storage_atlas_19", frames: [[1056,0,138,285],[521,0,128,326],[131,0,128,328],[261,0,128,328],[391,0,128,328],[785,0,127,322],[582,328,139,272],[0,331,199,198],[201,330,204,193],[0,0,129,329],[1048,287,131,291],[914,0,140,285],[914,287,132,289],[651,0,132,312],[407,330,173,221]]},
		{name:"storage_atlas_20", frames: [[0,0,113,334],[1026,212,170,205],[645,181,126,282],[369,213,133,269],[900,212,124,282],[773,204,125,282],[504,0,130,275],[115,0,163,230],[837,0,176,202],[178,232,189,195],[504,277,139,257],[636,0,199,179],[0,336,176,214],[1015,0,169,210],[280,0,171,211]]},
		{name:"storage_atlas_21", frames: [[371,0,157,219],[0,0,170,205],[530,206,280,120],[0,207,123,283],[868,0,125,270],[530,0,167,204],[699,0,167,204],[812,272,280,120],[480,328,159,206],[641,394,180,180],[172,0,197,176],[273,383,205,160],[273,221,205,160],[995,0,202,165],[823,394,180,180],[1005,394,180,180],[125,207,146,227]]},
		{name:"storage_atlas_22", frames: [[364,0,117,261],[1055,237,97,291],[1056,0,126,229],[938,237,115,246],[928,0,126,235],[0,364,166,184],[631,218,164,174],[182,182,166,184],[168,475,240,120],[483,0,160,189],[450,425,260,110],[450,263,179,160],[0,0,180,180],[0,182,180,180],[182,0,180,180],[168,368,280,105],[645,0,139,216],[786,0,140,214],[797,237,139,205]]},
		{name:"storage_atlas_23", frames: [[265,146,93,280],[521,290,96,253],[0,293,96,253],[1099,0,96,280],[0,0,97,291],[909,146,99,261],[99,0,164,170],[265,0,193,144],[909,0,188,144],[360,290,159,153],[619,366,153,157],[774,444,400,60],[98,361,151,160],[99,172,137,187],[360,204,308,84],[772,0,135,202],[460,0,136,202],[670,204,156,160],[598,0,172,159],[1010,282,156,160]]},
		{name:"storage_atlas_24", frames: [[155,354,98,237],[255,462,187,115],[131,0,197,121],[444,462,187,115],[599,160,187,115],[0,354,153,154],[148,123,102,229],[0,188,146,164],[393,282,127,178],[763,389,139,149],[599,277,193,110],[788,152,193,110],[255,282,136,168],[522,161,75,290],[0,0,129,186],[983,80,129,156],[679,0,143,150],[983,238,143,136],[1033,376,126,154],[633,389,128,164],[904,376,127,153],[252,123,147,157],[540,0,137,158],[401,0,137,159],[824,0,267,78]]},
		{name:"storage_atlas_25", frames: [[127,0,180,100],[309,82,177,94],[488,110,177,94],[667,110,177,94],[846,110,130,127],[235,352,112,141],[462,407,106,137],[772,239,120,120],[894,247,120,120],[692,491,246,58],[940,491,246,58],[671,206,99,154],[311,495,149,105],[1036,0,147,119],[126,237,149,113],[0,0,125,148],[0,457,125,139],[0,150,124,146],[309,0,224,80],[1016,247,120,120],[570,407,120,120],[127,512,182,86],[869,0,165,108],[702,0,165,108],[535,0,165,108],[127,352,106,158],[692,362,120,120],[814,369,120,120],[349,342,234,63],[936,369,120,120],[1058,369,120,120],[978,121,129,124],[127,102,129,133],[277,178,195,80],[277,260,195,80],[474,206,195,80],[0,298,115,157]]},
		{name:"storage_atlas_26", frames: [[0,431,75,157],[108,60,102,135],[314,300,103,114],[531,330,106,105],[764,500,104,100],[212,152,117,113],[617,507,117,87],[0,314,106,115],[225,267,87,139],[842,196,112,101],[451,213,119,99],[419,314,110,104],[210,416,110,104],[0,0,246,58],[0,60,106,133],[842,299,125,90],[961,102,125,90],[715,218,125,92],[77,509,125,88],[834,102,125,92],[961,194,125,90],[344,0,149,93],[690,312,107,105],[116,267,107,119],[606,116,107,111],[495,0,149,93],[344,95,147,93],[969,375,87,122],[768,0,360,32],[768,34,360,32],[768,68,360,32],[646,0,120,114],[331,190,118,108],[248,0,94,150],[1058,375,102,103],[1058,480,104,101],[1097,222,93,108],[522,437,93,113],[1088,102,91,118],[108,388,100,119],[322,420,98,112],[493,95,111,116],[0,197,114,115],[572,229,116,99],[639,419,123,86],[969,286,126,87],[715,116,117,100],[422,420,98,112],[799,391,99,107],[870,500,100,100]]},
		{name:"storage_atlas_27", frames: [[219,109,80,100],[620,105,80,100],[649,207,46,47],[267,266,73,57],[96,262,71,78],[592,278,53,39],[1040,91,97,92],[718,96,96,88],[718,0,104,94],[934,0,104,93],[511,93,107,81],[0,26,116,81],[242,26,115,81],[943,95,85,101],[1149,0,44,62],[418,0,91,109],[0,277,66,57],[342,266,50,41],[1139,91,59,141],[1040,0,107,89],[824,0,108,90],[511,0,108,91],[301,179,91,85],[935,198,89,85],[814,241,90,83],[169,262,40,40],[906,285,58,43],[1131,234,53,94],[743,258,52,86],[394,245,76,74],[478,176,57,136],[649,258,92,80],[0,109,97,83],[118,105,99,83],[1030,185,99,77],[0,194,94,81],[966,285,40,40],[169,304,40,40],[342,309,40,40],[472,314,40,40],[592,319,40,40],[384,321,40,40],[426,321,40,40],[267,325,40,40],[0,336,40,40],[42,336,40,40],[797,330,399,7],[0,0,416,24],[359,26,55,151],[211,211,54,125],[416,111,60,132],[537,278,53,70],[816,172,117,67],[702,186,110,70],[537,207,110,69],[118,26,122,77],[824,95,117,75],[99,190,110,70],[621,0,95,103],[301,109,52,59],[1026,264,84,58]]}
];


lib.webfontAvailable = function(family) { 
	lib.properties.webfonts[family] = true;
	var txtFilters = lib.webFontTxtFilters && lib.webFontTxtFilters[family] || [];
	for(var f = 0; f < txtFilters.length; ++f) {
		txtFilters[f].updateCache();
	}
};
// symbols:



(lib.animation_rubbing_1_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.animation_rubbing_2_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.animation_rubbing_3_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.ariel_accessory_1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.ariel_accessory_2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.ariel_accessory_3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.ariel_accessory_4 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ariel_accessory_5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.ariel_accessory_6 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ariel_body = function() {
	this.initialize(img.ariel_body);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,299,688);


(lib.ariel_bottom_1 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ariel_bottom_2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.ariel_bottom_3 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.ariel_bottom_4 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.ariel_bottom_5 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.ariel_bottom_6 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.ariel_bottom_7 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.ariel_bottom_8 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.ariel_dress_1 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ariel_dress_2 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ariel_dress_3 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ariel_dress_4 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.ariel_dress_5 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.ariel_dress_6 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.ariel_dress_7 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.ariel_dress_8 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ariel_eyes_1 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.ariel_eyes_2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.ariel_eyes_3 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.ariel_hair = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ariel_head = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.ariel_jacket_1 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.ariel_jacket_2 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.ariel_jacket_3 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.ariel_jacket_4 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.ariel_jacket_5 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.ariel_jacket_6 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.ariel_jacket_7 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.ariel_jacket_8 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.ariel_mask_1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.ariel_mask_2 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.ariel_mask_3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.ariel_mask_4 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.ariel_mask_5 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.ariel_mask_6 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shoes_1 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shoes_1_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shoes_2 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shoes_2_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shoes_3 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shoes_3_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shoes_4 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shoes_4_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shoes_5 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shoes_5_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shoes_6 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shoes_6_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.ariel_top_1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.ariel_top_2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.ariel_top_3 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.ariel_top_4 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.ariel_top_5 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.ariel_top_6 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.ariel_top_7 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.ariel_top_8 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.background_1_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_2_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_3_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_4_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_5_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banner_1_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banner_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.body_pointer_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.cancel_redirect_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.check_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.copyright_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.credits_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.curtain_2_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.curtain_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.elsa_accessory_1 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.elsa_accessory_2 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.elsa_accessory_3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.elsa_accessory_4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.elsa_accessory_4fc = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.elsa_accessory_5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.elsa_accessory_6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.elsa_body = function() {
	this.initialize(img.elsa_body);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,279,698);


(lib.elsa_bottom_1 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.elsa_bottom_2 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.elsa_bottom_3 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.elsa_bottom_4 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.elsa_bottom_5 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.elsa_bottom_6 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.elsa_bottom_7 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.elsa_bottom_8 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.elsa_dress_1 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.elsa_dress_2 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.elsa_dress_3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.elsa_dress_4 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.elsa_dress_5 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.elsa_dress_6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.elsa_dress_7 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.elsa_dress_8 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.elsa_eyes_1 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.elsa_eyes_2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.elsa_eyes_3 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.elsa_hair = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.elsa_head = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.elsa_jacket_1 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.elsa_jacket_2 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.elsa_jacket_3 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.elsa_jacket_4 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.elsa_jacket_5 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.elsa_jacket_6 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.elsa_jacket_7 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.elsa_jacket_8 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.elsa_mask_1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.elsa_mask_2 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.elsa_mask_3 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.elsa_mask_4 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.elsa_mask_5 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.elsa_mask_6 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shoes_1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shoes_1_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shoes_2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shoes_2_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shoes_3 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shoes_3_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shoes_4 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shoes_4_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shoes_5 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shoes_5_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shoes_6 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shoes_6_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.elsa_top_1 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.elsa_top_2 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.elsa_top_3 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.elsa_top_4 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.elsa_top_4_1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.elsa_top_5 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.elsa_top_5_1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.elsa_top_6 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.elsa_top_7 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.elsa_top_8 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.elsa_top_8_1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.facebook_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.free_games_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_1_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_2_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.hanger = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.hanger2 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_0_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_1_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_2_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_3_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_4_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.instruction_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.location_0_1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.location_0_2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.location_0_3_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.location_0_4_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.location_1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.location_1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.location_1_3_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.location_1_4_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.logo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.logo_2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.mannequin3 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.model1_maneken = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.model2_maneken = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.model4_maneken = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.more_games_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.mulan_accessory_1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.mulan_accessory_2 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.mulan_accessory_3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.mulan_accessory_4 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.mulan_accessory_4_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.mulan_accessory_5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.mulan_accessory_6 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.mulan_accessory_6_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.mulan_body = function() {
	this.initialize(img.mulan_body);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,317,898);


(lib.mulan_bottom_1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.mulan_bottom_2 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.mulan_bottom_3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.mulan_bottom_4 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.mulan_bottom_5 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.mulan_bottom_6 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.mulan_bottom_7 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.mulan_bottom_8 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.mulan_dress_1 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.mulan_dress_2 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.mulan_dress_3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.mulan_dress_4 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.mulan_dress_5 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.mulan_dress_6 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.mulan_dress_7 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.mulan_dress_8 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.mulan_eyes_1 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.mulan_eyes_2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.mulan_eyes_3 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.mulan_hair = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.mulan_head = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.mulan_jacket_1 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.mulan_jacket_2 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.mulan_jacket_3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.mulan_jacket_4 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.mulan_jacket_5 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.mulan_jacket_6 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.mulan_jacket_7 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.mulan_jacket_8 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.mulan_mask_1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.mulan_mask_2 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.mulan_mask_3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.mulan_mask_4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.mulan_mask_5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.mulan_mask_6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.mulan_shoes_1 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.mulan_shoes_2 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.mulan_shoes_3 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.mulan_shoes_4 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.mulan_shoes_5 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.mulan_shoes_6 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.mulan_top_1 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.mulan_top_1_1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.mulan_top_2 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.mulan_top_3 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.mulan_top_3_1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.mulan_top_4 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.mulan_top_5 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.mulan_top_6 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.mulan_top_7 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.mulan_top_8 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.nav_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.next_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_0_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_1_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_2_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_3_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_4_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_5_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_6_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_7_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_8_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_9_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.photo_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.photoflash_1_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.photoflash_2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.photoflash_3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.pipe_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.play_again_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.play_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.play_redirect_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.redirect_1_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.redirect_2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.redirect_3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.remove_1_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.shadow1 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.shadow2 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.shadow3 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.shadow4 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.shadow_decor_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.shelf_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.smoke_1_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.sound_1_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.sound_2_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.tiana_accessory_1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.tiana_accessory_2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.tiana_accessory_3 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.tiana_accessory_4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.tiana_accessory_5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.tiana_accessory_6 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.tiana_body = function() {
	this.initialize(img.tiana_body);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,173,652);


(lib.tiana_bottom_1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.tiana_bottom_2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.tiana_bottom_3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.tiana_bottom_4 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.tiana_bottom_5 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.tiana_bottom_6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.tiana_bottom_7 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.tiana_bottom_8 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.tiana_dress_1 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.tiana_dress_2 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.tiana_dress_3 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.tiana_dress_4 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.tiana_dress_5 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.tiana_dress_6 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.tiana_dress_7 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.tiana_dress_8 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.tiana_eyes_1 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.tiana_eyes_2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.tiana_eyes_3 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.tiana_hair = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.tiana_head = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.tiana_jacket_1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.tiana_jacket_2 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.tiana_jacket_3 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.tiana_jacket_4 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.tiana_jacket_5 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.tiana_jacket_6 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.tiana_jacket_7 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.tiana_jacket_8 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.tiana_mask_1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.tiana_mask_2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.tiana_mask_3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.tiana_mask_4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.tiana_mask_5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(56);
}).prototype = p = new cjs.Sprite();



(lib.tiana_mask_6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(57);
}).prototype = p = new cjs.Sprite();



(lib.tiana_shoes_1 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.tiana_shoes_1_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.tiana_shoes_2 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.tiana_shoes_2_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.tiana_shoes_3 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.tiana_shoes_3_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.tiana_shoes_4 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.tiana_shoes_4_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.tiana_shoes_5 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.tiana_shoes_5_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.tiana_shoes_6 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.tiana_shoes_6_for_closet = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.tiana_top_1 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.tiana_top_2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(58);
}).prototype = p = new cjs.Sprite();



(lib.tiana_top_2_1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(59);
}).prototype = p = new cjs.Sprite();



(lib.tiana_top_3 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.tiana_top_4 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.tiana_top_5 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.tiana_top_6 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.tiana_top_7 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.tiana_top_7_1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(60);
}).prototype = p = new cjs.Sprite();



(lib.tiana_top_8 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.title_1_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.title_2_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.title_3_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.track_move_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.wardrobe_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.redirect_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A4/SvMAAAgldMAx/AAAMAAAAldg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-120,320,240);
p.frameBounds = [rect];


(lib.redirect_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.redirect_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.redirect_3_img();
	this.instance.setTransform(-160,-120);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-120,320,240);
p.frameBounds = [rect];


(lib.redirect_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.redirect_2_img();
	this.instance.setTransform(-160,-120);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-120,320,240);
p.frameBounds = [rect];


(lib.redirect_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.redirect_1_img();
	this.instance.setTransform(-160,-120);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-120,320,240);
p.frameBounds = [rect];


(lib.play_redirect_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_redirect_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.cancel_redirect_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.cancel_redirect_img();
	this.instance.setTransform(-120,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-60,240,120);
p.frameBounds = [rect];


(lib.preloader_32_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FC7FA6").s().p("AgQARQgIgIAAgJQAAgJAIgHQAHgIAJAAQAKAAAHAIQAIAHAAAJQAAAJgIAIQgHAIgKAAQgJAAgHgIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-2.5,-2.5,5,5);
p.frameBounds = [rect];


(lib.preloader_30_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FC7FA6").s().p("AGNBOQgUgLgNgWQgMgVAAgYQAAghAXgaQAbgeAqAAQAXABASAIQARAHAQARIgXAWQgWgWgdAAQgZAAgRAQQgSARABAXQgBAYATARQARARAbABQAQgBAMgGQALgIAIgPIgyAAIAAgdIBWAAIAAAGQAAAWgMAUQgLAVgTAKQgSAKgZABQgbAAgVgMgAmXA/QgagaAAglQAAgXALgVQAMgUAWgMQAUgNAZAAQAjAAAbAbQAaAaAAAkQAAAmgaAZQgaAagkABQgoAAgYgbgAmAgoQgRAQAAAYQABAdAUAQQAQANAVAAQAWAAARgRQAQgRAAgYQAAgWgQgSQgRgQgXAAQgYAAgQAQgAEhBWIhJhvIAABvIghAAIAAirIAgAAIBJBwIAAhwIAhAAIAACrgABzBWIAAirIAgAAIAACrgAgwBWIAAirIAnAAQAjAAASAKQASAJAMAWQAMAUAAAaQAAATgHARQgGARgMALQgMALgNAEQgOAEgeABgAgQA2IAQAAQAUAAAKgGQALgEAFgNQAHgMAAgSQgBgZgPgPQgNgOgdAAIgLAAgAhrBWIgOgkIhFAAIgPAkIgiAAIBDirIAhAAIBCCrgAizASIAuAAIgWg4gAoRBWIAAirIAgAAIAACLIAwAAIAAAgg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53,-9,106.1,18);
p.frameBounds = [rect];


(lib.preloader_27_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","rgba(255,255,255,0.686)","rgba(255,255,255,0)"],[0,0.525,1],0,0,0,0,0,13).s().p("AgCAIIhwAzIBrg9Ig0hwIA9BrIBxg0IhrA9IAzBxg");
	this.shape.setTransform(11.5,11.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,23,23);
p.frameBounds = [rect];


(lib.preloader_25_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","rgba(255,255,255,0.686)","rgba(255,255,255,0)"],[0,0.525,1],0,-0.1,0,0,-0.1,18.2).s().p("AgHAIIisgIICsgHIAHisIAICsICsAHIisAIIgICsg");
	this.shape.setTransform(18,18);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,36,36);
p.frameBounds = [rect];


(lib.preloader_23_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgdAeQgMgNAAgRQAAgQAMgNQANgMAQAAQARAAANAMQAMANAAAQQAAARgMANQgNAMgRAAQgQAAgNgMg");
	this.shape.setTransform(4.3,4.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,8.5,8.5);
p.frameBounds = [rect];


(lib.preloader_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgD5Au4MAAAhdvIHzAAMAAABdvg");
	this.shape.setTransform(25,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,50,600);
p.frameBounds = [rect];


(lib.preloader_16_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FCB9D5","#FEF5F9"],[0,1],5.7,-217.9,-4.2,159.7).s().p("Eg+fAu4MAAAhdvMB8/AAAMAAABdvg");
	this.shape.setTransform(400,300,1.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","rgba(255,255,255,0.298)","rgba(255,255,255,0)"],[0,0.467,1],-49.9,0,50,0).s().p("AnzPnIAA/NIPnAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-100,100,200);
p.frameBounds = [rect];


(lib.preloader_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.098)").s().rr(-90,-40,180,80,40);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-40,180,80);
p.frameBounds = [rect];


(lib.preloader_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#DE0044").s().p("ADkDHQgMAAgKgEQgKgEgHgJQgFgIgBgNQABgRAKgMQAJgLAPgIQAPgIAQgEIAEgWQgNAOgMAFQgMAEgKgBQgTABgMgMQgJgJgCgPIgIAKQgOAQgPAFQgOAFgLgBQgRAAgKgJQgKgJgDgSQgFAJgJAIQgJAJgLAFQgLAFgOAAQgMABgLgHQgNgGgHgOIgEgKIgJALQgPAPgPAGQgQAFgKgBQgTABgMgMQgMgMAAgYIAAgNIACgNIAsjHIA7gIIguDWIgCAHIAAAGQAAAIAEAEQAFADAHAAQAMgBAKgJQAFgFAEgHIAAgDQAAgVAGgWQAGgYANgWQANgWASgOQASgNAbAAQAQAAAJAFQAHAGABAJIAAADIAEgWIA5AAIgdCGIgBAHIAAAGQAAAJADAEQAFAEAIAAQAMAAAIgLQAIgLAFgPIAAAAIAbh/IA6AAIgdCGIgBAFIAAAFQAAAHACAGQADAFAHAAQAKAAAIgKQAJgJAEgOIAciBIA6AAIgpC4QANgEAJgHQAJgHAIgLQAGgLAGgRIARAAQgHAagNAPQgMAPgNAHQgNAIgNADIgGAdQgGAcgMAPQgMAPgOAFQgNAGgMAAIgDgBgADhCCQgJAEgFAHQgFAGAAAIQAAAEADAFQADAEAHAAQAGAAAHgJQAGgJAEgSIACgLQgKADgJAGgAAqhAQgKALgHASQgIARgEASQgEARAAAPQAAAPADAHQAEAGAEABQAGACADAAQAHAAAGgEQAHgEAFgIQAFgIADgLIAUhYQAAgDgCgEQgBgDgEgDQgDgDgHAAQgNAAgKAMgAlVBjIA2j8IA8gIIgdCGQAQgCANgJQAMgJAJgPQAKgOAFgRQAFgRAAgQQAAgPgEgMQgGgNgKgHQgMgHgRAAQgxAAgbAaQgbAZgBAtQAAALABAFIADAIIACAEQgVAAgLgIQgLgKAAgVQABgUAMgTQAMgSAUgPQAVgOAYgJQAZgJAZAAQAhABAVALQAVAKAJASQALASgBAVQABAUgJASQgHATgPAQQgPAPgVAKQgWAJgbAAIgCAAIgYBwg");
	this.shape.setTransform(0,3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.7,-17,75.5,40);
p.frameBounds = [rect];


(lib.preloader_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FC7FA6","#FFFFFF"],[0,1],20,25,20,-25).s().rr(-75,-25,150,50,25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-25,150,50);
p.frameBounds = [rect];


(lib.preloader_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FC7FA6").s().rr(-80,-30,160,60,30);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-30,160,60);
p.frameBounds = [rect];


(lib.preloader_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.098)").s().rr(-160,-25,320,50,25);
	this.shape.setTransform(150,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10,-10,320,50);
p.frameBounds = [rect];


(lib.preloader_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(0,0,0,0.2)","rgba(255,255,255,0)"],[0,1],0,15,0,-14.9).s().p("A3bCVIAAkqMAu2AAAIAAEqg");
	this.shape.setTransform(150,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,30);
p.frameBounds = [rect];


(lib.preloader_5_tween = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.682)").s().p("EgnoAnpQwbwbAA3OQAA3NQbwbQQbwbXNAAQXOAAQbQbQQbQbAAXNQAAXOwbQbQwbQb3OAAQ3NAAwbwbg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-358.8,-358.8,717.6,717.6);
p.frameBounds = [rect];


(lib.preloader_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A3bCVIAAkqMAu2AAAIAAEqg");
	this.shape.setTransform(150,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,30);
p.frameBounds = [rect];


(lib.preloader_4_tween = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AQRZHQjYBFjTg0Qjjg4hTirQgsBJhZA0QhTAwhmAUQhmAUhggMQhjgLhCgrQg/AchfAYQiJAjhZgMQh+gQgxhrQgjApg6AkQg4AjhEAYQizA/iugfQjEgkg9iQQgkhPAUhTQA9j6Adj1QAjkvgejEQhKAXhBgCQh3gDhHhTQjjDOkWBZQktBhkQhJQl+hlgJjlQgEgwARhaQAYh0A2j9QiZg5hkiDQhxiVALi3IABAAQAGilB9iZQCPitEQiAQCwhTDNguQDhgzDLAHQHxARC1FZQDvhkCgBaQB2hPCBAAQCOAABVBlQCehuCwgeQB/gWB0AbQCBAeBSBUQBLg9BsgpQBugqBugKQEGgYBvCcQBVg1BtgeQBwgfBrADIAkhkQDEiXBLgkQCPhGC2AUQCTARBUBbQBVBcACCSQBsiID8AiQCRAUBbBAQBrBLAQB/QDAABBuB8QCbgvClA4QCYA0BUCLQBNCAAFCyQAFCshACtQhCCyh8CCIAAABQjIDvktBEIAeBjIhfBbIguAPQi9A9hJAOQiXAdhtgmQhYgfhChLIhDBIIghAAQAnDOhGDXQhIDaicCOQgxA4g4ArQidB2i+AOQgaACgZAAQijAAiQhSg");
	this.shape.setTransform(0,17.5,0.583,0.583);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.008)").s().p("EgiWAPnIAA/NMBEtAAAIAAfNg");
	this.shape_1.setTransform(0,17.6);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-220,-82.4,440,200);
p.frameBounds = [rect];


(lib.preloader_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#BD255E").s().p("AAUCVIgUgUIgSAUI0yAAQg/ABgrgtQgsgsgBg9QABg9AsgrQArgsA/gBIUxAAIATAUIAUgUIUyAAQA9ABAsAsQAtArgBA9QABA9gtAsQgsAtg9gBg");
	this.shape.setTransform(150,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,30);
p.frameBounds = [rect];


(lib.preloader_3_tween = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#323232","#4C4C4C"],[0,1],0,-5.7,0,5.1).s().p("Ailg4QAcgEA7APQA/AQAPgBQAQABA/gQQA7gPAcAEQgHAsghBEQhGgnhMAIQg1AGgzAbQgihIgHgqg");
	this.shape.setTransform(-287,-75.6,0.595,0.595);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#313131","#4B4B4B"],[0,1],-8.4,-21,1.1,12).s().p("Ai4BeQAPh+ADgTQAViiAdgZQgNECASDDQgsAPgxAJQAJg1ALhcgAhMhHQgIh7AHgNQAOABAMgIQAKgFAFgKQATB6AXBOQAcBTAsAvQg0Avg5AgQgjhlgKiWgAA1g7QgghIgGhrQAJAHAcBDQAcBDAfAWQAkAZA6gUQgfA8gmAvQgzgagghGg");
	this.shape_1.setTransform(-281,-39.5,0.923,0.923);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#323232").s().p("AlcE+QAjjXAKgzQAmjGBQhKQAeAJARAFQAZAGAYAAQAAAQAFAYQALAAATgKQAZgNAAgQIANgBQAAASAWANQASAJANAAQAFgbAAgYIAegJQAjAhAVAlQALAUAXA3QAmBZBFAVQA/ATA/gsQhxEPjPCTQjGCPkPAOQAOhDAgjIgAgxkCQgQgOgTgFQgGAbAAAcQgogBgrgPIg8iFQgfhLgHgzQAkgGBNAVQBRAWAVgCQAWACBPgWQBMgVAkAGQgHAzgfBLIg8CFIgRAFQAAgVgFgXQgTAFgRAOQgRARAAATIgNABQAAgUgUgRgAh+oMQgjgVgZgbIAhgMQBhBXBfhXIAhAMQgZAbgiAVQgkAVghAGQghgGglgVg");
	this.shape_2.setTransform(-283.6,-51.5,0.595,0.595);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CC9933").s().p("AlcE/QAjjXAKg0QAmjGBQhKQAeAKARAEQAZAGAYAAQAAARAFAYQALAAATgLQAZgMAAgRIANgBQAAATAWAMQASAKANAAQAFgbAAgYIAegJQAjAgAVAmQALATAXA4QAmBYBFAUQA/ATA/grQhxEPjPCUQjGCOkPAOQAOhDAgjHgAgxkBQgQgOgTgFQgGAbAAAbQgpAAgqgQIg8iFQgfhLgHgzQAkgFBNAUQBRAWAVgCQAWACBPgWQBMgUAkAFQgHAzgfBLIg8CGIgRAFQAAgVgFgXQgTAEgRAOQgRARAAATIgNABQAAgUgUgQgAh+oMQgjgVgZgaIAhgNQBhBYBfhYIAhANQgZAagiAVQgjAWgiAGQghgGglgWg");
	this.shape_3.setTransform(-283.6,-51.8,0.595,0.595);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFCC").s().p("AlcE/QAjjYAKgzQAmjGBQhJQA5ASAnABQAAARAFAXQAKABAUgLQAZgNAAgQIANgBQAAASAWANQASAKANgBQAFgaAAgYIAegJQAjAgAVAmQALATAXA4QAmBYBFAUQA/AUA/gsQhxEPjPCTQjHCQkOANQAOhDAgjHgAgxkBQgQgOgTgFQgGAbAAAbQgpgBgqgPIg8iFQgfhLgHgzQAkgFBNAUQBRAWAVgCQAVACBQgWQBMgUAkAFQgHAygfBMIg8CGIgRAEQAAgUgFgXQgTAEgRAOQgRAQAAAUIgNABQAAgUgUgQgAh+oMQgjgVgZgaIAhgNQBhBYBfhYIAhANQgZAagiAVQgjAWgiAGQghgGglgWg");
	this.shape_4.setTransform(-283.6,-50.8,0.595,0.595);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-307.2,-86.6,47.1,70.7);
p.frameBounds = [rect];


(lib.preloader_2_tween = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgNIkQgPgPgHgTIAAAAQgLgcAGgpIAHgdIAShPIABgBIABgFIgTAJIAAAAQgbALgaABIgDAAIgYAAQgPgCgSgEIgogRQgMgJgIgNIgEgHQgGgLgEgOQgcAkgjAYIgPAKQgSASgWAOQg0AkgyAEQhhAGhCg6QhHg+AAh2QABg7AyjWQA9j/AGgoQAHgvgFgWQgGgXgYgQIA2grQAkgcApgJQApgKAxAGQBIAHAKA9QAGAogXBmQgMAyg2DOQgxDAgBA+QAAAmAPASQAOARAZAAQAPAAATgJQApgrAVgqQAfhBAoiUQAmiQALhUQgDgeAEgXQAGgsAigOQAKgEAWgEQAXgDAPABIAAAAQAXgCAgAEQBCAJAZAXQAhAfgWA9QgQAqgPAsIAfgYQA/gTAqgCQBEgDAiAkQASATAEAbQADAVgGAcQAxgtAugPQA4gTA/AWQA3ATAeA9QAYAyAAA9QgBBTgjBSQgjBSg7A4IgBABQgjAgglATIg8ArIgLAEQgYAIgXAFIhNAGIgrgHIgOgEQgDAPAAALQAAAjAQA2Ig2AqQg5ATgpACIgIAAQg3AAgegfgAFjArQhIBngUA2QANAUAdAJQAXAHASgFQAIgLAIgNIAPgdIAPgrIAFgQQAMgtACgqQADgigHgMIgBgCIgBAAIgCgBQgVAXgbAlgAA6hpQgfB0gNBhQgHAzABATQAAAXAGARIAKghIAdhqIACgGIABgCIAgiEQAIgnABgZQACgqgLgVIgEgGQgOArgMAug");
	this.shape.setTransform(139.2,-6.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AzUG+QgLgFACgVIAGgiIAEgUIA6kQQAqi8AZiWQg7AZgcAQQgwAegQAnQgQAjAMAfIADAHIAGAKQAOAWAeAMQgiALgkgGQgkgGgcgVQhBguARhOQADgPAHgPIAVgnQANgUATgUIASgTIAHgGIAZgUICHhSQAWgLAYgJICCgqIADgBIATgEIASgEIATgEIB+gOIANAAIAJgBIAPAAQAnABAjAEIBiAZIAhAQQAcAPAXAUQANALALAOIAyBcQAMAoACAyQAHCThNCTQhJCPh9BpQiBBqiPAgQg1ALgyAAQhjAAhagsgAnWE4IAUg3QAth8AbhqQAThHAJg8IAFgiIABgMIAAgOIABgOQAAgSgCgKIAAgCIAAgBQgEgOgIgSIgIgPIAYgMIAOgHIANgGIAGgDIABAAQAggPAbgGQAqgLAcAKIACABQAHACAFAEIAQAPQAGAIADAMIABADIABADIABASIAAAOIgBANQBShwBGgGQAagCASAJIAKAHIADACIAGAGIANAjIABAOQgBAzghA3QgUAhgwA6QgIgPgHgJQgMgSgIABQg3AEhBCSIgvBwQgXA8gNAQQgkAxhTAgQgpAPgaAAQgbAAgJgSgADCEOQhfgLgrg+Qgmg4AHhZIAAgKQADgaAGgbQAbh7BchiQBhhmB5gVQBFgMAxAUIAFACIAFADIAMAGIARANQAWAUAJAeIAEAOIABAQIAAACIAAANQgBA7g6A9QguAwhDAjQgRAJg0AUQgsATgYAPQgUAMgDAHQgDAEABAKIABAOQAFAYAZANQAZANAZgEQBjgOBDg1QAogfAhgxQAaA3ASAcQAgAuAkANQAMAEAKAAIAFAAIAHgBQAPgDAKgKIAGgKQAHgNgBgSQAAgVgSgXQgGgIgigiQg8g/gHhBQgBgUABgTQABgRAFgQQAGgVALgTIAFgHIAEgHQAPgVAUgSIAVgQQAagTAhgNIAsgNIAOgDIBpgDIAJACIAHADIAZAMQAPAMAEARIAAAEQADARgKATQgNAdghAVIgTANIgZgZQgRgNgPAAQgTAAgHAIQgIAJAAATIABAFIACAHQADAKALAQIAEAFQAMARAgAmIAPAUIAGALQAnBBgHA9QAKgIAQgJIAdgOQAUA3ANAWQAZAqAkAOIAEABIAAABIATADQAIABAIgCIADgBIAJgFQAUgOAAghQAAgVgSgYQgGgIgigjQg8hCgHhBQgCgVACgTQACgPADgOQAGgXANgVIACgCIAPgWQAMgOAPgMIAXgRQAMgIAOgGIA1gVIAjgHIBpACQAJACAHADQAeAMAKAVIACAEIAAABQAIAVgNAaQgOAbggAVIgSAMIgagbQgRgOgPgBQgSgBgIAIQgHAIAAAUQAAAIALAUIAdAqIACACIAGAIIACADIAFAHIAvBKQAHASAFASIACAKQANBDglBCQgvBUheAfQg6ATg1gFQg8gFgughQgZgUgSgaQgSgbgFgdQgeA0g3AkQg1Ajg9AJQg+AKg0gTQg4gVgggyQgtAvhZAdQhHAYhCAAQgTAAgTgCgAFLjfQgpAkgdBbIAmgVQAXgOANgMQAKgKAJgOIAKgRIAFgMIABgDIABgEQADgMgCgJQgCgMgLAAQgMAAgQANg");
	this.shape_1.setTransform(-65.9,-5.4);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AuhGtQgnAAgVgLQgZgLAGgYQAkiXARiRQAViugQh7QgQh5gtgWQA0goBdAAQApAAAdALQAgAKAIATQAeBGgBCrQgBCYgXBmQAphFAshcQA0huAOg4QADgMgFgMQgEgMgJgBQA2gaA9gJQBKgKASAdQASAdADCUQABBBgBCEQAnhUAbhkQARhEAXh6QAIgqAAgJQAAgXgPgbQgUgkgigOQAngRAsgJQAzgLAlAFQA7AHAIAxQAEASgEAeIgFA1QgDAqgZBbQgaBbgkBhQhZDyg8AtQgbAVhXATQhbATABgbQAKh5AFhGQAIh/gLhRQg3CdhWCHQgfAzgmAiQgVAUglAbQgOAMgkAIQghAIgiAAIgEAAgAKQGjQgogJgjgTQgkgUgcgcQg1A+heADQgjABgigIQgegHgRgMQgtgfgVg2QgVg2AKg8QAHgrATg+QAVhEAIglQAEgUAAgIQAAgLgIgGQgVAMgsA8QgSAYg4BUQgcArgiA/IgrBWQgbA3h0AQQgsAFgegEQgegFAJgMQBIhiBJjpQBGjaAHiDQABgTgEgPIgOghQA4gbApgHQA8gJAkAeQASAQgCAiQgBANgNA+QgKA0gOA2QgOA1gKAbQBAg+BGghQBCgeA3ACQA2ADAYAlQAbAogRBHQgLAtglBqQggBkgCA+QgDA8AmAOQAjAMA5gfQg7hfAeiHQAdh/BZhUQBMhFBhgCQBcgBBHA6QhMAHg2AqQgwAmglBGQgdA5gQBFQgMA2ABApQADBCAqABQAtABApheQAchBAOhHQAHgogGgPQgIgQgjgBQAQgaAdgXQAggaAggJQBSgaAgBYQAbBIgMBYQgMBXgtBIQgwBNhJAjQg1Aag7AAQgfAAgggHg");
	this.shape_2.setTransform(8,64.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-205.8,-63.9,412.4,171.1);
p.frameBounds = [rect];


(lib.preloader_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FC7FA6").s().rr(-155,-20,310,40,20);
	this.shape.setTransform(150,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-5,-5,310,40);
p.frameBounds = [rect];


(lib.preloader_1_tween = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AuvEhQBujGAAjDIAAgOQgKjtigh1QiNhmj4gEIgZAAQieACivApQiqAoiSBEQh/A8hkBOQBuhhCdhKQCShECrgpQCugpCfgBIAZAAQD4ADCNBmQCfB1ALDuIAAANQAADQh7DRQhvC8i1CSQCmiRBiizgAooH6QANgQARgiIAYg2QAyhyAag5QAohUAggzQA1hTA2gjQgpAngoBGQgYApghBGQgbA4gxBzIgZA1QgQAjgNAPQgSAWghAXgAFZHgQg6ghgMg6QgJguAWgLQAVgLAHAhQALA7A7AhQA3AgA9gJQCwgaB6hcQiFB6jOAeQgNACgOAAQguAAgrgZgAbRHUQhUg1gphlQgKgRAWgOQAVgPALAWQAcBCAgAoQApAzA5AXQAeALAdAAQAeABAYgMIABAAQguAdgvAAQgxAAgxgfgAP7HNQhYgxguhVQgMgYASgVQASgWAMAYQAjBBAlAoQAuAyA1ATQBAAVAwgYQgpAigxAAQgsAAgzgcgEAizAD1QgGgqgRgoQgQgogxhCIg6hLQgkgygNggQgWg0AJgwQAJg0AsgQQgPAZAAAmQABAkAPAkQANAgAkAxQAUAcAmAvQAxBDAQAnQARAnAGArQgKA8gkA3QgiAyg2AnQBPhMAOhegAW3FMQAYghAMgtQAMgxgag5QgQgjgug/IhFhUQgtg5gLghQgSg3AJgrQAKgyArgRQgPAZgBAkQAAAiAMAkQALAiAtA4IBGBUQApA4ARApQAYA3gHA0QgJBIgjApQggAkhEAcQAsgeAYgjgAFehBQAghpBXg/QgxA9gZA+QgnBjALBzIBAgnIAygdQAdgSATgNIgFAGQgZAXgoAYIhFApIhAAnQABiDAXhIgEgkkAAqIACgLQgJgzAYg2QAag3A/gtQgfAfgRAkQgZA1AJA1QgEAdAEAcQgUgEgWgKgAlwiOQAEgwgFgYQgKgrgwgIQgigHgxAMQghAIgnAQQgcANgEgNQBVgrA7gOQAxgMAjAFQAvAJAKArQAFAYgEAwIgLB8IgrA3gANVjAQAChohlgmQhQgfhtATQiLAYh/BiQCPiACkgcQBsgTBRAfQBkAlgBBpQAAAmgVAJQgGADgEAAQgKAAAAgQgAAljmQgGgEAAgFQAAgmgagQQgVgNgnADQgwAEg1AnQBNhHBBgGQAlgDAWAOQAaAPAAAlQABAsgVAEIgDAAQgGAAgFgEgAe7laQA8gaBDgLQB8gQBCAZQAWAKAOAMQAVAWgYAQQgYAPgNgSQgNgOgXgJQhFgbh5ATQhxAQhUA7QAtgsBBgdgATklrQA7gbBBgMQB9gXBCAYQAdAKALAQQANASgYALQgYAMgGgJQgNgPgbgJQhEgZh6AYQhsAThUA8QAugsA+geg");
	this.shape.setTransform(-63.6,-18.2,0.576,0.576);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#FFFF66","#FFCC00"],[0,1],0,-9.7,0,20.3).s().p("Ay/gHIAbiPQg0ASgZAKQhHAagoAaQg4AjgVAqQgRAlAGAmIgCATQgXgJgPgPQgSgQgFgWQANhFBZhJQBDg4BYgpQBggtB4gbQCKgfByAHQCHAJBOA/QBaBIAGCLQADBWgkBdQmUAulaBWQAgiVAdicgAUNCkIgrgsQgagagMgVQgig5Ang+QAxhTB8gUQAxgIAoAGQAnAGAKAQQgIARgQAEQgPAEgQgJQg2ghgrAdQgrAdANA/QAIAlA3BCQA4BEAKAqQhagNhcgLgAldg9QAugXAmgJQA/gPAIAkQADANgHBKIgJBgIBVhyQBShvA9gGQAqgDAAAfQAAAegXAlQgRAZgeAjQgVgVgZACQhHAFhDByQhKAFhiAJQAbiLgNhHgAMNB8QgsgugKgjQgOgyAng4QA3hOB3gWQAvgJAlAFQAmAEAJAOQgKAYgSACQgNABgWgKQg0gZgnAcQgpAeAMA+QAIAlAvA0QA5A+AMAXQhggHh5gGgADrg1QBXhNBlgSQBFgMAvAUQAuATAIAnQAHApgnAtQgsA0heAtIgdAOIgqAAQAmgZANgMQAVgUAQgbQAPgbAEgkQAFgqgRgXQgZgigwAUQg2AWgoBTQgRAggGAeQgEAYAAAkIiSADQAthlBThHg");
	this.shape_1.setTransform(-66.9,-26.3,0.893,0.893);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFBE0E").s().p("EghrALHQAdiRBIlJQBJlIAtkHIAJgnIgxASQiGA0g3A5QgXAXgNAcQgzBtA9BZQhhAAhPhFQhUhJAchSQAjhuB9hqQBtheCahIQCOhDCqgqQC6gtCpgCIAaAAQECADCYBuQCzCAALEEIAAAOQgHDkiKDgQiFDajXCbQjdCfjyAsQhVAQhRAAQirAAibhFgAsUIJQBNjVAxi8QA2jNAFiBQADgygFgWQgGgigcg1IApgVQBjgyA/gQQBHgRAyARQA4ASAOA7QADAOAAAdQABAYgCASQCQjDB7gLQA7gFAiAcQAjAbAEA3QgFBMg5BTQgiAzhRBYQgPgYgLgPQgVgbgOABQhhAHhxDoQgMAYhFCbQgpBegWAbQgzA/h2AyQhbAmg7AAQgSAAgPgDgAChF2QhshFgNiOQAEg1ANg6QAvjVCgiqQCoizDSgkQCFgXBbAtQBoAyAJB7QgIBbhkBcQhPBJhxA2QhvAzhuA9QgnAWgPArQgNAmAJAvQAIAqAtAYQAqAWAsgHQCrgZB1hbQBHg3A5hYQAtBjAgAwQA2BRA/AWQAhALAbgFQAagFARgTQAggmgIhFQgGhBghgqQgPgVgkgjQgnglgQgTQhAhNgLheQgEgjATg1QARgtAYgjQAwhEBRgwQBOgtBdgSQCHgYBNAbQBEAXAIA3QgFAegYAdQgYAfgnAXIghAUIgsgnQgdgVgbAAQgzAAgLApQgIAeAQAvQAPAtBpB4QBeCDgNCCQASgQAcgQIAxgYQAkBhAWAmQArBJA/AYQAmAPAegIQAdgJAPgbQAUgmgCg8QgBg8gWgjQgLgRhShTQhGhHgXhCQgLgfgDgfQgDgdAOgtQAMgoASgeQAuhMBWgyQBSgwBlgPQCGgSBNAeQBDAaAJA3QgFAdgYAdQgYAdgnAWIggATQgkgjgJgHQgcgWgbgCQg2gCgJArQgIAhATAtQALAdBGBdQBHBfAUAvQAUAuAGAzQgNBnhSBVQhQBThzAjQhkAehdgHQhngIhQg2QgtgfgfgpQgggsgIgvQg1BVhgA5QhbA3hqAPQhsAQhbgfQhighg3hRQhEBCiEAuQiIAviFABIgIAAQiQAAhbg7gAJcl1QgaAJgdAfQgiAlgdA6QgaA3gGAhQgBAJAAAvIBBgmQAngYAWgVQATgSAQgXQASgbAIgZQANgogCggQgDgjgZAAQgIAAgLAEg");
	this.shape_2.setTransform(-66.1,-9.6,0.576,0.576);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["#E68525","#FFCC00"],[0,1],0,14.2,0,31.2).s().p("A1sH1QgNgGACgYIAHglQAUhjAyjmQAvjTAdipQhDAcgfATQg3AigSArQgRAnANAkQAPAmAsASQgmANgogHQgogHgggXQhJg0AThXQAQhMBThLQBJhBBrgyQBvg0CDgbQCUgeB6ANQCNAPBRBHQBdBSAGCXQAHClhVCmQhSCgiNB1QiRB4ihAjQg6ANg5AAQhvAAhlgxgAoRFfQBCivAmiSQAWhQAKhDQAQhqgTglIgOgbIBAggQAlgRAegHQA1gNAiAQQAnASAAA1IgCAeQBdh+BPgHQApgDAXAVQAWAVAAApQgBA5glA+QgWAlg2BBQgKgRgHgKQgOgUgJABQg+AFhJCjIg0B/QgbBCgOATQgpA3hdAjQguASgcAAQgfAAgLgUgADZEvQhqgMgxhGQg5hTAhiWQAeiKBohuQBsh0CIgXQBagQA8AhQBFAlgCBYQgBBDhBBEQg0A2hLAnQgUALg6AXQgxAVgbARQgWANgEAIQgFAIAEAXQAFAbAdAPQAbAPAdgFQBvgQBLg7QAtgjAlg3QAdA+AVAfQAjA0ApAOQAjAMAXgQQAWgQAAglQAAgXgUgaQgHgJgmgmQhEhIgHhJQgKhjBHhIQBAhCBogUQBNgNAwAMQAqAKAOAcQAMAagPAfQgPAgglAYIgVAOIgcgcQgTgOgRgBQgVAAgJAKQgIAKAAAVQAAATAXAeQAOASAkArQBFBagJBXQALgKASgKIAggPQAXA+AOAYQAcAwAoAPQAjAOAXgQQAWgQAAgkQAAgYgUgbQgGgJgngoQhDhKgIhJQgKhkBIhGQBAg/BogQQBMgKAwAOQArAMAOAdQAMAagPAgQgQAfgkAXIgVANQgXgZgGgEQgSgQgRgBQgVgBgJAJQgIAJAAAVQABATAuA+QA3BJANAfQAsBmg4BjQg0BehqAjQhAAVg8gFQhDgFg0gmQgdgWgTgdQgVgfgFghQgiA7g+ApQg7AmhEALQhGALg7gVQg/gYgjg4QgzA0hkAiQhQAbhJAAQgWAAgWgDgAFzj6QguAnggBnIArgYQAZgPAOgOQATgSANgYQAOgcgDgVQgDgNgNAAQgNAAgSAPg");
	this.shape_3.setTransform(-65.9,-5.2,0.893,0.893);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.lf(["#82FFAC","#FFFFFF"],[0,1],-11.4,35.7,8.1,-35.8).s().p("ABXH+QAAgZAThPIAkiQQApiSAVhOQAliLAEhBQAFg+gjgYQA8gSApACQA7ACAnAqQgggYgwgDQgpgDgqAMQAgAoguDFQgPA+gaBaIggByQgSA+gXBiQgRBLgBATQgEA6AgAjQgvgiABhAgApsC9QAAhDA6jwQBDkeAHguQAHgugDgVQgFghgfgVQAtghBFgDQBLgCAjApQglgYg5ABQg5AAglAXQAXAfgFBEQgFA6hDEXQhAEJAABHQgBBBAUAsQATArAqAjQhig1AAiVgAGxE4QglgBgPgSQAQAKAfgEQAYgEAVgLQBIglAlhyQAkhygbhhQAXAcAEAjQALBegjBbQglBfhCAiQgYANgfAAIgDAAgAl/EYQAuAXBShGQBFg8Abg1QAjhIAridQApiYALhdQACgKgHgdQgGgYAHgKQAIgNAcgFQAdgEAlAEQBZAKAWAnQgZgZhOgMQhRgNgLAfQgDAKAEAeIADAkQgMBdgpCZQgrCcgjBIQgKAVgbAfQgeAjghAaQg5AtgqAAQgXAAgTgNg");
	this.shape_4.setTransform(136.1,-8.5,0.893,0.893);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["#82FFAC","#FFFFFF"],[0,1],-62.3,9.2,-55.1,36.1).s().p("AicAmQA/hOBTgZQBigfBMBOQhWhDhmArQhXAkg0BRg");
	this.shape_5.setTransform(186.9,-18.6,0.893,0.893);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.lf(["#19FE68","#FFFFCC"],[0,1],-5,23.6,14.5,-35.4).s().p("AHcFhQAXhAAFhAQAFg9gPgWIgFgJIgLgDQgggHg3A7QgsAvgzBSQhegThmgRQAfhvAKgzQAVhvgVgrQB7gfAsAwQAWAXgFAxQgDAdgOA9IA7g4QAigeAbgPQBHgnBRAZQA1ASAbA7QAYAzAAA9QAABggqBbQhOgYhYgWgAjZDmQAghfAdh9QAdh0AIhGQgFgkAIgOQAOgXBRALQA/AIAUASQAbAYgUA1QhIDDglDBQhWgMhbgLgAqrDEIA6jyQAiiRAKg7QAGgqgBgYQgDghgRgXQAtgYBAgBQBFgCAVAfQARAZgIA+QgDAbgOA+QgPBBgkCDQgjCCgPBHQhTgGhegDg");
	this.shape_6.setTransform(145.3,-27.5,0.893,0.893);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.lf(["#19FE68","#FFFFCC"],[0,1],-8.3,21.2,-21.7,67.7).s().p("AAOJOQgigjAEg7QABgTAQhMIANg1QgkASggAEQgiAEgsgKQgugKgVghQgTgcgFgyQguBnhOA2Qg7Apg4ADQhuAHhJhAQhQhHAAiEQABhCA5jxQBDkdAHgvQAJg0gHgZQgGgZgbgTQAogeAvgLQAtgMA3AHQBRAJALBEQAHAsgaBzQgNA4g9DnQg3DZgBBFQAAAqARAVQAPATAcAAQAmAAA5g2QAygyAYgyQAkhIAsinQArihAMheQgGgoALgVQAWgnBkAOQBJAKAcAaQAlAigaBFQgpBsghB8QgjCDgNBtQgIA5ABAVQADBDAnAXIAFgTIBCjtQArifAEhGQAEg/gigXQBHgVAvgCQBNgEAmApQAUAVAFAfQADAXgHAgQA3gzAzgRQA/gVBHAZQA+AVAhBEQAbA4AABDQAABfgoBcQgnBdhEA/QhIBDhWAQQhfAShigwQgPBAAAAfQgBAoASA8QhBAVgsACIgKAAQg+AAgjgkgAFxBJQhSBzgWA9QAPAWAgAKQAhAKAYgMQBHglAkiFQAOgzADgtQACgqgIgNIgEgBQgeAAhUB0g");
	this.shape_7.setTransform(142.4,-8,0.893,0.893);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.lf(["#004E40","#00DC72"],[0,1],0.1,-3.6,-0.9,8.4).s().p("AgqAwQABgIAQhAIAMg1IA7gwIgZBoQgNBCAPAkIg8AtQgMgfAHgvg");
	this.shape_8.setTransform(139.5,34.4,0.893,0.893);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.lf(["#004E40","#00DC72"],[0,1],2.6,-13.6,-6.4,19.4).s().p("AhAEIQgLgPgBgJIAih4QAVhLAMgwQAShRAEgkQAJhJgWgeQALggACgDIAhgbQAnAagKBZQgFApgaBnIhUE4QgMgHgMgPg");
	this.shape_9.setTransform(148.1,-5.5,0.893,0.893);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.lf(["#004E40","#00DC72"],[0,1],1.5,-8.2,-1.5,14.3).s().p("AgBABQAQhbgPgYIgBgBQArg0ASAFQAEAFACAMQAIA+gfBfQgkByg/AhIgLAFQAug8AUhng");
	this.shape_10.setTransform(180.5,2.7,0.893,0.893);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.lf(["#004E40","#00AA61"],[0,1],-2.9,5.1,6,-3.8).s().p("AkaBTQAEgdARhIQCYBJCSgcQCHgZBvhoQhhB0iaA3QhbAihaAAQhEAAhBgUg");
	this.shape_11.setTransform(177.6,29.4,0.576,0.576);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.lf(["#004E40","#00DC72"],[0,1],-4.1,0.4,7.4,6.9).s().p("AgiBQQgjgIgUgVQgTgTgJgfQAfgkAWg0QAEAjAKAYQAMAcAYAPQAXARAqAFQAmAFAdgGIgbAlQgeANgdABIgJABQgYAAghgIg");
	this.shape_12.setTransform(128.2,21.6,0.893,0.893);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.lf(["#00AA61","#00C148"],[0,1],-7,-33.5,7.5,29.7).s().p("AAWOgQg1g3AFhcQACgfAah1IAThSQg5AdgwAGQg1AHhFgQQhHgQgig0QgcgqgIhOQhHCfh6BUQhaA/hXAFQiqALhyhkQh9htABjNQABhnBYl2QBom7AMhHQANhSgKgmQgKgogqgcIBehKQDShGBOB7QBFBrgwDQQgTBXhgFnQhVFRgBBrQAABBAbAhQAXAdArAAQA8ABBXhVQBOhNAmhOQA2hwBGkEQBCj6ASiSQgEg1AGgoQALhMA7gZQAQgHAngGQApgGAZABIAFBPQBxAQAsAoQA5A1goBrQhACpgzDAQg2DMgVCoQgMBXABAiQAFBpA9AjIAIgeQBBjoAkiHQBEj5AHhrQAGhig2gkIBfhKIBJAnQCDgLA/BDQAgAiAGAvQAEAjgJAzQBVhPBQgbQBhggBuAmQBgAhAzBpQAqBYAABoQgBChgUBVQgcB5hSBZQhvCGiwAyQi/A3ijhRQgSBKgEAkQgGAwAIAwIB2AXIhfBKQhkAghFADIgQABQhfAAg3g3gAI8B9Qh+CygiBeQAXAkAyAPQAyAPAlgSQBvg5A4jPQAVhOAEhIQAEhCgNgUIgFAAQgwAAiCC0g");
	this.shape_13.setTransform(136.6,-4.6,0.576,0.576);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("A7AKSIAGgXQAdAcBygIQBxgJAmgfQBlhSAOgOQAxgvAyhPQBhibBDibQAvhpBJjXQAfDtgCCEQgBh5gcjNQhJDUgvBrQhDCchhCbQgyBOgxAvQgQAQhjBQQgtAmiEADIgVABQhvAAAJgpgAR7KqQhPgRg7glQg0ggg7g+Qg5BCg0AcQg8AghWADQguABgxgJQg7gLgegVQhCgtghhNQgfhJAFhTQAEBIAfA8QAhBAA5AoQAeAVA7ALQAxAJAugCQBDgCAxgTQAvgSAqgmIAgggQgXgqgKgWQgqhfAEh3QAFB+A6BdQAWAlAEADQACAEAjAgQAvAsAvAZQAzAcBDAOQD5A2Cri5QBKhQArhuQAqhsADhxQAEB1gmBzQgnB2hLBXQhQBehpAnQhGAahMAAQgyAAg1gLgAukJ4IADgqQAmAJB1geQBzgdAhgZQBQg9B9k5QBukSA9j2QAiiIAEh4QAHBGgYCFQgkDQiCFTQiNF2haBEQgiAZh0AeQhZAXgrAAQgPAAgJgDgAmVJYQAPgXAKgRQBVAFBfggQBqgkAcg4QBBiBBeiZQB5jBBdhmQApgtAqgEQAvgFABA6QgDgPgQgRQgIgIgQACQgOABgKAIQhfBMiSDsQhjChhZC0QgeA7h8AhQhNAUhAAAQgbAAgZgEgAKJBbQBGjPARhDQAHgeADgdQAEAsgOA5QgPA+hAC7Qg6C4gFBmQgGhnA9jIgA09C1QARhMAMh2QAJheADhfQgBBogJBqQgMCFgTBTIgbB7IgPAagARaB2QAehuAmhIQAzhjA+g/QBEhFBWggQAbAKAcAPQhsAahRBKQhKBDg7BxQghA/gcBhQgjBzgEBZQgEhbAkiFgAColGQAbhZAdiMIALgyQAIgjADgYQAEAcgKAzQgFAcgLAsQgaB+gWBOQgVBKgmBpIgYAXQA2iTAVhIgA5amEQgWiug9hEIAXgKQArBIARCKQALBZABBgQgDhKgJhFgAnQpVQgZg4gpgjIAfgKQAUAbAPAfQAWAygGAxQgDgbgNgdgAgvqtIAOgGQAJAdgDAlIAAAHQgDgcgRgng");
	this.shape_14.setTransform(7.8,65.3,0.576,0.576);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.lf(["#FF7FE5","#FFCBFF"],[0,1],0.8,-23.8,-0.7,25.7).s().p("AOZEAIAEgSQAIgqgFgWQgGgcgbgKQAzg3A1gKQBAgMAbBJQAbBLgLBcQhVgWhkgVgAwehMQgPhwgngsQA3gbBSABQBTACANAeQAbA/AECMQADB3gOB8QhiANhpASQAVi+gRiJgAIcDEQASg0AdgtQAdguAkghQBCg7BVgMQBVgMBLArQhFAQg1AuQgvArgmBJQgNAZgOAnQhWgOhngMgAqWgoQAFgUgHgTQAsgSA0gIQBHgMAOAXQAWAjAADuIiBAKQgEg8gLhSQgfBZgXA8IhsANQBRibAYhegAEICsIAJglQAGgjgDgMQgDgOgVgTQgqAXhABZQh+gFh4ACQAghqAUhfQAVhiAEhCQABgVgDgPQgDgMgIgSQB7g4A2AuQAQANgGArQgDAYgKAoQgTBbgRA5QgOAtgiBfIA/g+QA9g7BHgiQBFgjA4gCQA6gCAaAiQAcAlgSBJQgHAegZBKQhggJhMgEgAlOA0QALgxAThlIAKg4QACgcgNgdQgQgkgagXQAlgNAkgFQAqgHAeAFQA2AHAFAsQADARgEAeIgFA4QgDAngXBVQgWBRgiBiQhMACg7AEQARg2APhDg");
	this.shape_15.setTransform(8.8,50,0.893,0.893);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FF7FE5").s().p("A7AKkQBCkOAdj7QAjkwgcjdQgXivg9hDQBWgrB/ADQCBADAUAvQA0B5gEEoQgEEEglCmIgrDAQCIjnBIiKQB7jrAjiQQAHgfgLgeQBGgbBQgNQBugSAWAjQAeAxADE8QABBkgFE+QByj1AuiTQAmh9AykPIAQhYQADgqgVguQgYg3gpgkQA6gUA4gIQBAgKAwAGQBSALAJBFQAEAagFAvIgJBXQgFBFgsCdQgrCbg+CmQiYGhhiBKQghAZh1AeQh3AegkgKQAFhzALh/QALiAACglQAIiagjkKQhKDVguBrQhDCbhiCbQgxBPgxAvQgQAPhkBRQgtAliDAEIgVAAQhwAAAKgogAR7K7QhQgRg7gkQgzggg8g/Qg4BCg1AdQg7AfhWADQguACgxgJQg7gLgfgVQhKgzgghZQgehUAPhcQAMhDAih1QAmiAALg2QALg1gFgUQgFgVghgdQheA0ifD8QhrCqhiDHQgfA8h8AgQhvAdhSgNQB9i5B7mJQB1l2AOjmQACgfgGgYQgEgTgNgcQDBhXBUBIQAYAUgJBDQgFAlgQA/QgdCMgaBZQgWBIg1CTIBhhfQBghcBug4QBrg2BXgDQBagDAoA1QArA7gcBzQgJAmgsCCQgsCFgTBNQhAEDBeA+QAxAgBJgSQArgLBLgnIgSgcQhiifA1jiQAxjUCRiGQBnheCDgSQCFgTB0BCQhsAahRBJQhKBDg6ByQgcA0gbBUQgfBigKBTQgcDgCEAEQBgACBOiqQA1h0AbiMQAMhBgHgiQgJgpgqgQQBPhVBRgPQBkgTApByQAsB2gTCSQgTCQhKB3QhPB/h2A6QhWAqhiAAQgyAAg1gLg");
	this.shape_16.setTransform(7.9,64.3,0.576,0.576);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FF63DD").s().p("A5SLrQhEAAglgSQgrgVAKgoQBAkHAdj9QAjkwgbjXQgbjThQgmQBbhGCiABQBIABAzARQA3ATAOAhQA0B6gCEoQgCELgoCyQBHh4BOijQBai+AYhiQAFgVgHgUQgIgVgQgDQBfgtBqgPQB/gTAgAzQAfAzAGECQADBxgEDoQBFiTAviwQAeh2AojUQANhKABgPQAAgogbgwQgjg9g7gYQBEgfBNgQQBZgTBBAJQBmANAOBVQAGAfgFA0IgJBcQgFBJgtCfQgtCfg+CpQicGmhnBOQgxAliWAhQifAiADgvQAQjTAIh6QAOjegTiPQhfETiWDsQg3BYhBA8QglAig/AwQgaAVg+AOQg7ANg8AAIgEAAgAR2LZQhFgPg+ghQg+gigwgyQhdBsiiAGQg+ACg8gPQg0gMgdgUQhPg3glheQgjheARhoQAMhKAhhsQAkh3AOhBQAHgkAAgOQgBgTgMgKQglAUhMBqQggAqhhCSQgyBMg6BtIhNCWQgwBgjJAbQhNAKgzgIQg1gIAQgVQB8iqCAmWQB5l/AOjjQACghgIgZQgEgMgVguQBjgwBHgLQBqgRA+A1QAgAbgEA9QgBAVgWBsQgTBbgYBdQgZBegRAuQBvhrB6g5QB0g2BeAFQBgAFAqBBQAtBFgdB7QgUBPhAC5Qg3CvgDBsQgGBpBCAXQA9AVBkg1QhnimA1jrQAyjgCaiQQCGh5CngDQCggDB9BnQiFALhfBKQhTBChBB7QgyBigbB6QgWBeADBGQAEBzBKACQBPACBHikQAxhxAXh7QAOhHgMgaQgNgeg9gBQAcgsAygpQA4gsA3gSQCPgtA4CaQAuB+gUCaQgVCYhPB9QhTCGh+A9QhcAshnAAQg2AAg5gMg");
	this.shape_17.setTransform(7.8,64.3,0.576,0.576);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-206.2,-63.9,413.5,171.4);
p.frameBounds = [rect];


(lib.instruction_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EhdvAu4MAAAhdvMC7eAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.wardrobe_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.wardrobe_img();
	this.instance.setTransform(-214,-250);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-214,-250,428,500);
p.frameBounds = [rect];


(lib.title_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_3_img();
	this.instance.setTransform(-290,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-290,-80,580,160);
p.frameBounds = [rect];


(lib.title_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_2_img();
	this.instance.setTransform(-290,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-290,-80,580,160);
p.frameBounds = [rect];


(lib.title_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_1_img();
	this.instance.setTransform(-290,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-290,-80,580,160);
p.frameBounds = [rect];


(lib.tiana_top_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.tiana_top_1();
	this.instance.setTransform(-70.4,-110.5);

	this.instance_1 = new lib.tiana_top_2();
	this.instance_1.setTransform(-34.7,-50);

	this.instance_2 = new lib.tiana_top_3();
	this.instance_2.setTransform(-38,-99.7);

	this.instance_3 = new lib.tiana_top_4();
	this.instance_3.setTransform(-86,-99.9);

	this.instance_4 = new lib.tiana_top_5();
	this.instance_4.setTransform(-86,-108.5);

	this.instance_5 = new lib.tiana_top_6();
	this.instance_5.setTransform(-84.9,-110);

	this.instance_6 = new lib.tiana_top_7();
	this.instance_6.setTransform(-38,-100);

	this.instance_7 = new lib.tiana_top_8();
	this.instance_7.setTransform(-69.9,-110);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

	// Слой 2
	this.instance_8 = new lib.tiana_top_2_1();
	this.instance_8.setTransform(-11.5,-65.7);

	this.instance_9 = new lib.tiana_top_7_1();
	this.instance_9.setTransform(-33.5,-63.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_8}]},1).to({state:[]},1).to({state:[{t:this.instance_9}]},4).to({state:[]},1).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70.4,-110.5,156,160);
p.frameBounds = [rect, new cjs.Rectangle(-34.7,-65.7,95,118.8), new cjs.Rectangle(-38,-99.7,98,112), new cjs.Rectangle(-86,-99.9,169,210), new cjs.Rectangle(-86,-108.5,172,159), new cjs.Rectangle(-84.9,-110,171,211), new cjs.Rectangle(-38,-100,99,107), new cjs.Rectangle(-69.9,-110,156,160), null];


(lib.tiana_top_2_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_top_2();
	this.instance.setTransform(-6,-55.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,98.5);
p.frameBounds = [rect];


(lib.tiana_shoes_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.tiana_shoes_1();
	this.instance.setTransform(45.9,132.5,0.72,0.72);

	this.instance_1 = new lib.tiana_shoes_2();
	this.instance_1.setTransform(51.3,132.5,0.72,0.72);

	this.instance_2 = new lib.tiana_shoes_3();
	this.instance_2.setTransform(50.6,141.9,0.72,0.72);

	this.instance_3 = new lib.tiana_shoes_4();
	this.instance_3.setTransform(53.9,144.4,0.72,0.72);

	this.instance_4 = new lib.tiana_shoes_5();
	this.instance_4.setTransform(53.4,144,0.72,0.72);

	this.instance_5 = new lib.tiana_shoes_6();
	this.instance_5.setTransform(51.1,140.9,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(45.9,132.5,105.1,163.5);
p.frameBounds = [rect, new cjs.Rectangle(51.3,132.5,100.1,155.5), new cjs.Rectangle(50.6,141.9,100.8,154.1), new cjs.Rectangle(53.9,144.4,97.2,145.5), new cjs.Rectangle(53.4,144,97.9,145.5), new cjs.Rectangle(51.1,140.9,100.1,147.6), null];


(lib.tiana_mask_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.tiana_mask_1();
	this.instance.setTransform(21,126.2,0.72,0.72);

	this.instance_1 = new lib.tiana_mask_2();
	this.instance_1.setTransform(25.8,128.2,0.72,0.72);

	this.instance_2 = new lib.tiana_mask_3();
	this.instance_2.setTransform(25.9,129,0.72,0.72);

	this.instance_3 = new lib.tiana_mask_4();
	this.instance_3.setTransform(17,123.4,0.72,0.72);

	this.instance_4 = new lib.tiana_mask_5();
	this.instance_4.setTransform(20.6,124.7,0.72,0.72);

	this.instance_5 = new lib.tiana_mask_6();
	this.instance_5.setTransform(25.6,128.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(21,126.2,84.3,48.2);
p.frameBounds = [rect, new cjs.Rectangle(25.8,128.2,79.2,50.4), new cjs.Rectangle(25.9,129,79.2,49.7), new cjs.Rectangle(17,123.4,87.9,55.5), new cjs.Rectangle(20.6,124.7,84.3,54), new cjs.Rectangle(25.6,128.1,79.2,50.4), null];


(lib.tiana_jacket_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.tiana_jacket_1();
	this.instance.setTransform(-135.1,-187);

	this.instance_1 = new lib.tiana_jacket_2();
	this.instance_1.setTransform(-42,-177);

	this.instance_2 = new lib.tiana_jacket_3();
	this.instance_2.setTransform(-93,-187.4);

	this.instance_3 = new lib.tiana_jacket_4();
	this.instance_3.setTransform(-52.1,-181);

	this.instance_4 = new lib.tiana_jacket_5();
	this.instance_4.setTransform(-96,-200.8);

	this.instance_5 = new lib.tiana_jacket_6();
	this.instance_5.setTransform(-135,-187.1);

	this.instance_6 = new lib.tiana_jacket_7();
	this.instance_6.setTransform(-40.9,-176.2);

	this.instance_7 = new lib.tiana_jacket_8();
	this.instance_7.setTransform(-92.9,-201);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-135.1,-187,270,388);
p.frameBounds = [rect, new cjs.Rectangle(-42,-177,100,119), new cjs.Rectangle(-93,-187.4,176,214), new cjs.Rectangle(-52.1,-181,115,157), new cjs.Rectangle(-96,-200.8,197,320), new cjs.Rectangle(-135,-187.1,270,388), new cjs.Rectangle(-40.9,-176.2,98,112), new cjs.Rectangle(-92.9,-201,194,320), null];


(lib.tiana_eyes_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.tiana_eyes_1();
	this.instance.setTransform(-0.3,0,0.36,0.36);

	this.instance_1 = new lib.tiana_eyes_2();
	this.instance_1.setTransform(-0.3,0,0.36,0.36);

	this.instance_2 = new lib.tiana_eyes_3();
	this.instance_2.setTransform(-0.3,0,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},4).to({state:[{t:this.instance_2}]},2).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance}]},2).wait(140));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.3,0,70.2,28.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.tiana_dress_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.tiana_dress_1();
	this.instance.setTransform(-62.8,-195);

	this.instance_1 = new lib.tiana_dress_2();
	this.instance_1.setTransform(-91.1,-205.5);

	this.instance_2 = new lib.tiana_dress_3();
	this.instance_2.setTransform(-52,-195);

	this.instance_3 = new lib.tiana_dress_4();
	this.instance_3.setTransform(-91,-206);

	this.instance_4 = new lib.tiana_dress_5();
	this.instance_4.setTransform(-58,-195.8);

	this.instance_5 = new lib.tiana_dress_6();
	this.instance_5.setTransform(-54,-206);

	this.instance_6 = new lib.tiana_dress_7();
	this.instance_6.setTransform(-54,-195);

	this.instance_7 = new lib.tiana_dress_8();
	this.instance_7.setTransform(-53,-194.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62.8,-195,153,400);
p.frameBounds = [rect, new cjs.Rectangle(-91.1,-205.5,182,301), new cjs.Rectangle(-52,-195,131,291), new cjs.Rectangle(-91,-206,173,314), new cjs.Rectangle(-58,-195.8,140,285), new cjs.Rectangle(-54,-206,132,289), new cjs.Rectangle(-54,-195,141,400), new cjs.Rectangle(-53,-194.9,132,312), null];


(lib.tiana_bottom_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.tiana_bottom_1();
	this.instance.setTransform(117.5,26.8);

	this.instance_1 = new lib.tiana_bottom_2();
	this.instance_1.setTransform(117.3,27.6);

	this.instance_2 = new lib.tiana_bottom_3();
	this.instance_2.setTransform(117.5,27);

	this.instance_3 = new lib.tiana_bottom_4();
	this.instance_3.setTransform(117.6,27.3);

	this.instance_4 = new lib.tiana_bottom_5();
	this.instance_4.setTransform(117.7,27.6);

	this.instance_5 = new lib.tiana_bottom_6();
	this.instance_5.setTransform(117.3,26.9);

	this.instance_6 = new lib.tiana_bottom_7();
	this.instance_6.setTransform(117.6,26.6);

	this.instance_7 = new lib.tiana_bottom_8();
	this.instance_7.setTransform(117.5,27);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(117.5,26.8,129,334);
p.frameBounds = [rect, new cjs.Rectangle(117.3,27.6,129,124), new cjs.Rectangle(117.5,27,129,342), new cjs.Rectangle(117.6,27.3,129,329), new cjs.Rectangle(117.7,27.6,129,332), new cjs.Rectangle(117.3,26.9,129,342), new cjs.Rectangle(117.6,26.6,129,133), new cjs.Rectangle(117.5,27,129,333), null];


(lib.tiana_bottom_8_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_bottom_8();
	this.instance.setTransform(-20.5,-70.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-81.5,91.1,245.8);
p.frameBounds = [rect];


(lib.tiana_bottom_7_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_bottom_7();
	this.instance.setTransform(-20.5,-70.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-81.5,91.1,104.7);
p.frameBounds = [rect];


(lib.tiana_bottom_6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_bottom_6();
	this.instance.setTransform(-20.5,-70.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-81.5,91.1,252.2);
p.frameBounds = [rect];


(lib.tiana_bottom_5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_bottom_5();
	this.instance.setTransform(-20.5,-70.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-81.5,91.1,245.1);
p.frameBounds = [rect];


(lib.tiana_bottom_4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_bottom_4();
	this.instance.setTransform(-20.5,-70.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-81.5,91.1,243);
p.frameBounds = [rect];


(lib.tiana_bottom_3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_bottom_3();
	this.instance.setTransform(-20.5,-70.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-81.5,91.1,252.2);
p.frameBounds = [rect];


(lib.tiana_bottom_2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_bottom_2();
	this.instance.setTransform(-20.5,-70.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-81.5,91.1,98.3);
p.frameBounds = [rect];


(lib.tiana_bottom_1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_bottom_1();
	this.instance.setTransform(-20.5,-70.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-81.5,91.1,246.5);
p.frameBounds = [rect];


(lib.tiana_accessory_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.tiana_accessory_1();
	this.instance.setTransform(8,12.8,0.72,0.72);

	this.instance_1 = new lib.tiana_accessory_2();
	this.instance_1.setTransform(7.9,16.3,0.72,0.72);

	this.instance_2 = new lib.tiana_accessory_3();
	this.instance_2.setTransform(-8.6,20.4,0.72,0.72);

	this.instance_3 = new lib.tiana_accessory_4();
	this.instance_3.setTransform(2.8,12.8,0.72,0.72);

	this.instance_4 = new lib.tiana_accessory_5();
	this.instance_4.setTransform(6.2,13.1,0.72,0.72);

	this.instance_5 = new lib.tiana_accessory_6();
	this.instance_5.setTransform(-8.6,16.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(8,12.8,39.6,108.7);
p.frameBounds = [rect, new cjs.Rectangle(7.9,16.3,38.9,90), new cjs.Rectangle(-8.6,20.4,67,77.8), new cjs.Rectangle(2.8,12.8,43.2,95.1), new cjs.Rectangle(6.2,13.1,38.2,50.4), new cjs.Rectangle(-8.6,16.5,67,81.4), null];


(lib.shoes_6_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_shoes_6_for_closet();
	this.instance.setTransform(-34.8,-24.5,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzHzIAAvmIPnAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.shoes_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_shoes_6_for_closet();
	this.instance.setTransform(33.7,-28.7,0.575,0.575,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXJXIAAyuISvAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.shoes_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_shoes_6_for_closet();
	this.instance.setTransform(-35.8,-30.2,0.664,0.664);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shoes_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_shoes_6();
	this.instance.setTransform(-35,-42.2,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shoes_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_shoes_5_for_closet();
	this.instance.setTransform(-32.1,-34.8,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzHzIAAvmIPnAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.shoes_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_shoes_5_for_closet();
	this.instance.setTransform(36.2,-25,0.575,0.575,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXJXIAAyuISvAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.shoes_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_shoes_5_for_closet();
	this.instance.setTransform(-35.8,-29.8,0.664,0.664);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shoes_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_shoes_5();
	this.instance.setTransform(-35.3,-45.2,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shoes_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_shoes_4_for_closet();
	this.instance.setTransform(-35.1,-24.5,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzHzIAAvmIPnAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.shoes_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_shoes_4_for_closet();
	this.instance.setTransform(35.4,-24.7,0.575,0.575,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXJXIAAyuISvAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.shoes_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_shoes_4_for_closet();
	this.instance.setTransform(-35.5,-36.8,0.664,0.664);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shoes_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_shoes_4();
	this.instance.setTransform(-34.7,-42.5,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shoes_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_shoes_3_for_closet();
	this.instance.setTransform(-35.5,-26.3,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzHzIAAvmIPnAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.shoes_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_shoes_3_for_closet();
	this.instance.setTransform(33.3,-28.4,0.575,0.575,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXJXIAAyuISvAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.shoes_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_shoes_3_for_closet();
	this.instance.setTransform(-35.5,-39.5,0.664,0.664);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shoes_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_shoes_3();
	this.instance.setTransform(-41.6,-44.1,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shoes_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_shoes_2_for_closet();
	this.instance.setTransform(-32.4,-24.5,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzHzIAAvmIPnAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.shoes_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_shoes_2_for_closet();
	this.instance.setTransform(32.8,-33,0.575,0.575,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXJXIAAyuISvAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.shoes_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_shoes_2_for_closet();
	this.instance.setTransform(-35.5,-34.8,0.664,0.664);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shoes_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_shoes_2();
	this.instance.setTransform(-39.4,-37.5,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shoes_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_shoes_1_for_closet();
	this.instance.setTransform(-35.5,-34.2,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzHzIAAvmIPnAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.shoes_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_shoes_1_for_closet();
	this.instance.setTransform(31.9,-33.3,0.575,0.575,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXJXIAAyuISvAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.shoes_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_shoes_1_for_closet();
	this.instance.setTransform(-35.5,-29.5,0.664,0.664);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shoes_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_shoes_1();
	this.instance.setTransform(-39.4,-41.4,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shelf_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.shelf_img();
	this.instance.setTransform(-208,-9,1,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-208,-9,416,18);
p.frameBounds = [rect];


(lib.shadow_decor_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.shadow_decor_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,200);
p.frameBounds = [rect];


(lib.set_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AlgFhQiTiTAAjOQAAjNCTiTQCTiTDNAAQDOAACTCTQCTCTAADNQAADOiTCTQiTCTjOAAQjNAAiTiTg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.respirator_6_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// ariel_mask_6.png
	this.instance = new lib.ariel_mask_6();
	this.instance.setTransform(-45.3,-22.4,0.582,0.582,6.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model4_maneken.png
	this.instance_1 = new lib.model4_maneken();
	this.instance_1.setTransform(-54.9,-67.9,0.808,0.808);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXLtIAA3ZISvAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-75,120,150);
p.frameBounds = [rect];


(lib.respirator_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_mask_6.png
	this.instance = new lib.tiana_mask_6();
	this.instance.setTransform(-18.6,-23.7,0.676,0.676,10.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model4_maneken.png
	this.instance_1 = new lib.model4_maneken();
	this.instance_1.setTransform(56.5,-69.8,0.831,0.831,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXLtIAA3ZISvAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-75,120,150);
p.frameBounds = [rect];


(lib.respirator_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// elsa_mask_6.png
	this.instance = new lib.elsa_mask_6();
	this.instance.setTransform(-38.8,-30.6,0.6,0.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model1_maneken.png
	this.instance_1 = new lib.model1_maneken();
	this.instance_1.setTransform(56.7,-73.3,0.712,0.712,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXMfIAA4+ISvAAIAAY+g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-80,120,160);
p.frameBounds = [rect];


(lib.respirator_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_mask_6.png
	this.instance = new lib.mulan_mask_6();
	this.instance.setTransform(-34.9,-24,0.649,0.649,2.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model2_maneken.png
	this.instance_1 = new lib.model2_maneken();
	this.instance_1.setTransform(-65.8,-67.8,0.696,0.696);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqIK8IAA13IURAAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.8,-70,131.6,140);
p.frameBounds = [rect];


(lib.respirator_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// ariel_mask_5.png
	this.instance = new lib.ariel_mask_5();
	this.instance.setTransform(-45.3,-42.4,0.582,0.582,6.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model4_maneken.png
	this.instance_1 = new lib.model4_maneken();
	this.instance_1.setTransform(-54.9,-67.9,0.808,0.808);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXLtIAA3ZISvAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-75,120,150);
p.frameBounds = [rect];


(lib.respirator_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_mask_5.png
	this.instance = new lib.tiana_mask_5();
	this.instance.setTransform(-20.9,-23.7,0.676,0.676,10.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model4_maneken.png
	this.instance_1 = new lib.model4_maneken();
	this.instance_1.setTransform(56.2,-69.8,0.831,0.831,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXLtIAA3ZISvAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-75,120,150);
p.frameBounds = [rect];


(lib.respirator_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// elsa_mask_5.png
	this.instance = new lib.elsa_mask_5();
	this.instance.setTransform(-38.8,-30.6,0.6,0.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model1_maneken.png
	this.instance_1 = new lib.model1_maneken();
	this.instance_1.setTransform(56.7,-73.3,0.712,0.712,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXMfIAA4+ISvAAIAAY+g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-80,120,160);
p.frameBounds = [rect];


(lib.respirator_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_mask_5.png
	this.instance = new lib.mulan_mask_5();
	this.instance.setTransform(-37.4,-24.6,0.649,0.649,3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model2_maneken.png
	this.instance_1 = new lib.model2_maneken();
	this.instance_1.setTransform(-65.8,-67.8,0.696,0.696);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqIK8IAA13IURAAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.8,-70,131.6,140);
p.frameBounds = [rect];


(lib.respirator_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// ariel_mask_4.png
	this.instance = new lib.ariel_mask_4();
	this.instance.setTransform(-46.2,-26.4,0.582,0.582,6.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model4_maneken.png
	this.instance_1 = new lib.model4_maneken();
	this.instance_1.setTransform(-54.9,-67.9,0.808,0.808);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXLtIAA3ZISvAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-75,120,150);
p.frameBounds = [rect];


(lib.respirator_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_mask_4.png
	this.instance = new lib.tiana_mask_4();
	this.instance.setTransform(-24.1,-23.7,0.676,0.676,10.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model4_maneken.png
	this.instance_1 = new lib.model4_maneken();
	this.instance_1.setTransform(56.1,-69.8,0.831,0.831,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXLtIAA3ZISvAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-75,120,150);
p.frameBounds = [rect];


(lib.respirator_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// elsa_mask_4.png
	this.instance = new lib.elsa_mask_4();
	this.instance.setTransform(-38.8,-29.6,0.6,0.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model1_maneken.png
	this.instance_1 = new lib.model1_maneken();
	this.instance_1.setTransform(56.6,-73.3,0.712,0.712,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXMfIAA4+ISvAAIAAY+g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-80,120,160);
p.frameBounds = [rect];


(lib.respirator_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_mask_4.png
	this.instance = new lib.mulan_mask_4();
	this.instance.setTransform(-35,-28.1,0.65,0.65,7.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model2_maneken.png
	this.instance_1 = new lib.model2_maneken();
	this.instance_1.setTransform(-65.8,-67.8,0.696,0.696);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqIK8IAA13IURAAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.8,-70,131.6,140);
p.frameBounds = [rect];


(lib.respirator_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// ariel_mask_3.png
	this.instance = new lib.ariel_mask_3();
	this.instance.setTransform(-47.3,-22.4,0.582,0.582,6.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model4_maneken.png
	this.instance_1 = new lib.model4_maneken();
	this.instance_1.setTransform(-54.9,-67.9,0.808,0.808);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXLtIAA3ZISvAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-75,120,150);
p.frameBounds = [rect];


(lib.respirator_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_mask_3.png
	this.instance = new lib.tiana_mask_3();
	this.instance.setTransform(-17.6,-23.7,0.676,0.676,10.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model4_maneken.png
	this.instance_1 = new lib.model4_maneken();
	this.instance_1.setTransform(56.5,-69.8,0.831,0.831,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXLtIAA3ZISvAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-75,120,150);
p.frameBounds = [rect];


(lib.respirator_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// elsa_mask_3.png
	this.instance = new lib.elsa_mask_3();
	this.instance.setTransform(-38.8,-30.6,0.6,0.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model1_maneken.png
	this.instance_1 = new lib.model1_maneken();
	this.instance_1.setTransform(56.7,-73.3,0.712,0.712,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXMfIAA4+ISvAAIAAY+g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-80,120,160);
p.frameBounds = [rect];


(lib.respirator_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_mask_3.png
	this.instance = new lib.mulan_mask_3();
	this.instance.setTransform(-34.6,-30.2,0.649,0.649,7.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model2_maneken.png
	this.instance_1 = new lib.model2_maneken();
	this.instance_1.setTransform(-65.8,-67.9,0.696,0.696);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqIK8IAA13IURAAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.8,-70,131.6,140);
p.frameBounds = [rect];


(lib.respirator_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// ariel_mask_2.png
	this.instance = new lib.ariel_mask_2();
	this.instance.setTransform(-47.3,-22.4,0.582,0.582,6.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model4_maneken.png
	this.instance_1 = new lib.model4_maneken();
	this.instance_1.setTransform(-54.9,-67.9,0.808,0.808);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXLtIAA3ZISvAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-75,120,150);
p.frameBounds = [rect];


(lib.respirator_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_mask_2.png
	this.instance = new lib.tiana_mask_2();
	this.instance.setTransform(-18.6,-23.7,0.676,0.676,10.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model4_maneken.png
	this.instance_1 = new lib.model4_maneken();
	this.instance_1.setTransform(56.5,-69.8,0.831,0.831,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXLtIAA3ZISvAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-75,120,150);
p.frameBounds = [rect];


(lib.respirator_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// elsa_mask_2.png
	this.instance = new lib.elsa_mask_2();
	this.instance.setTransform(-38.8,-30.6,0.6,0.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model1_maneken.png
	this.instance_1 = new lib.model1_maneken();
	this.instance_1.setTransform(56.7,-73.3,0.712,0.712,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXMfIAA4+ISvAAIAAY+g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-80,120,160);
p.frameBounds = [rect];


(lib.respirator_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_mask_2.png
	this.instance = new lib.mulan_mask_2();
	this.instance.setTransform(-30,-71.3,0.649,0.649,7.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model2_maneken.png
	this.instance_1 = new lib.model2_maneken();
	this.instance_1.setTransform(-66,-68,0.696,0.696);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqIK8IAA13IURAAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66,-71.3,131.6,141.4);
p.frameBounds = [rect];


(lib.respirator_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// ariel_mask_1.png
	this.instance = new lib.ariel_mask_1();
	this.instance.setTransform(-47.2,-22.4,0.582,0.582,6.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model4_maneken.png
	this.instance_1 = new lib.model4_maneken();
	this.instance_1.setTransform(-54.9,-67.9,0.808,0.808);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXLtIAA3ZISvAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-75,120,150);
p.frameBounds = [rect];


(lib.respirator_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_mask_1.png
	this.instance = new lib.tiana_mask_1();
	this.instance.setTransform(-20.9,-23.7,0.676,0.676,10.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model4_maneken.png
	this.instance_1 = new lib.model4_maneken();
	this.instance_1.setTransform(56.2,-69.8,0.831,0.831,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXLtIAA3ZISvAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-75,120,150);
p.frameBounds = [rect];


(lib.respirator_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// elsa_mask_1.png
	this.instance = new lib.elsa_mask_1();
	this.instance.setTransform(-38.8,-30.6,0.6,0.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model1_maneken.png
	this.instance_1 = new lib.model1_maneken();
	this.instance_1.setTransform(56.6,-73.3,0.712,0.712,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXMfIAA4+ISvAAIAAY+g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-80,120,160);
p.frameBounds = [rect];


(lib.respirator_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_mask_1.png
	this.instance = new lib.mulan_mask_1();
	this.instance.setTransform(-35,-28.2,0.65,0.65,7.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// model2_maneken.png
	this.instance_1 = new lib.model2_maneken();
	this.instance_1.setTransform(-65.8,-67.9,0.696,0.696);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqIK8IAA13IURAAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.8,-70,131.6,140);
p.frameBounds = [rect];


(lib.pipe_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pipe_img();
	this.instance.setTransform(-200,-3,1,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-3,399,5);
p.frameBounds = [rect];


(lib.mulan_top_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.mulan_top_1();
	this.instance.setTransform(-88,14.9);

	this.instance_1 = new lib.mulan_top_2();
	this.instance_1.setTransform(-31.9,20);

	this.instance_2 = new lib.mulan_top_3();
	this.instance_2.setTransform(-4.6,18.3);

	this.instance_3 = new lib.mulan_top_4();
	this.instance_3.setTransform(-88.1,14.2);

	this.instance_4 = new lib.mulan_top_5();
	this.instance_4.setTransform(-22,16.8);

	this.instance_5 = new lib.mulan_top_6();
	this.instance_5.setTransform(-21.9,16.9);

	this.instance_6 = new lib.mulan_top_7();
	this.instance_6.setTransform(-65,16.1);

	this.instance_7 = new lib.mulan_top_8();
	this.instance_7.setTransform(-22.2,16.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

	// Слой 2
	this.instance_8 = new lib.mulan_top_1_1();
	this.instance_8.setTransform(-2.7,43.8);

	this.instance_9 = new lib.mulan_top_3_1();
	this.instance_9.setTransform(-5.5,43.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8}]}).to({state:[]},1).to({state:[{t:this.instance_9}]},1).to({state:[]},1).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-88,14.9,204,193);
p.frameBounds = [rect, new cjs.Rectangle(-31.9,20,147,157), new cjs.Rectangle(-5.5,18.3,106.9,158), new cjs.Rectangle(-88.1,14.2,202,165), new cjs.Rectangle(-22,16.8,137,158), new cjs.Rectangle(-21.9,16.9,137,187), new cjs.Rectangle(-65,16.1,179,160), new cjs.Rectangle(-22.2,16.9,137,159), null];


(lib.mulan_top_8_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_top_8();
	this.instance.setTransform(-29,-59.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-29,-81.5,98.2,134);
p.frameBounds = [rect];


(lib.mulan_top_7_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_top_7();
	this.instance.setTransform(-63,-60.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63,-81.5,132.2,133.7);
p.frameBounds = [rect];


(lib.mulan_top_6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_top_6();
	this.instance.setTransform(-28.5,-58.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-28.5,-81.5,97.7,154.8);
p.frameBounds = [rect];


(lib.mulan_top_5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_top_5();
	this.instance.setTransform(-29,-59.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-29,-81.5,98.2,133.3);
p.frameBounds = [rect];


(lib.mulan_top_4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_top_4();
	this.instance.setTransform(-77.4,-62.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-77.4,-81.5,146.6,135.2);
p.frameBounds = [rect];


(lib.mulan_shoes_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.mulan_shoes_1();
	this.instance.setTransform(19.6,31.7,0.72,0.72);

	this.instance_1 = new lib.mulan_shoes_2();
	this.instance_1.setTransform(25.2,45.8,0.72,0.72);

	this.instance_2 = new lib.mulan_shoes_3();
	this.instance_2.setTransform(19.8,28.6,0.72,0.72);

	this.instance_3 = new lib.mulan_shoes_4();
	this.instance_3.setTransform(30.6,32.8,0.72,0.72);

	this.instance_4 = new lib.mulan_shoes_5();
	this.instance_4.setTransform(28.6,25.5,0.72,0.72);

	this.instance_5 = new lib.mulan_shoes_6();
	this.instance_5.setTransform(30.6,33.6,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(19.6,31.7,103,108);
p.frameBounds = [rect, new cjs.Rectangle(25.2,45.8,103,97.9), new cjs.Rectangle(19.8,28.6,108.7,115.2), new cjs.Rectangle(30.6,32.8,90.7,110.9), new cjs.Rectangle(28.6,25.5,92.2,118.1), new cjs.Rectangle(30.6,33.6,91.4,110.2), null];


(lib.mulan_mask_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.mulan_mask_1();
	this.instance.setTransform(47.5,-12.9,0.72,0.72);

	this.instance_1 = new lib.mulan_mask_2();
	this.instance_1.setTransform(48.2,-60.3,0.72,0.72);

	this.instance_2 = new lib.mulan_mask_3();
	this.instance_2.setTransform(46.8,-15.3,0.72,0.72);

	this.instance_3 = new lib.mulan_mask_4();
	this.instance_3.setTransform(47.5,-15.2,0.72,0.72);

	this.instance_4 = new lib.mulan_mask_5();
	this.instance_4.setTransform(47.4,-13.9,0.72,0.72);

	this.instance_5 = new lib.mulan_mask_6();
	this.instance_5.setTransform(47.1,-13.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(47.5,-12.9,66.3,57.6);
p.frameBounds = [rect, new cjs.Rectangle(48.2,-60.3,67.7,108), new cjs.Rectangle(46.8,-15.3,69.9,59.8), new cjs.Rectangle(47.5,-15.2,71.3,59.8), new cjs.Rectangle(47.4,-13.9,71.3,55.5), new cjs.Rectangle(47.1,-13.5,67.7,58.3), null];


(lib.mulan_jacket_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.mulan_jacket_1();
	this.instance.setTransform(-66.8,178.1);

	this.instance_1 = new lib.mulan_jacket_2();
	this.instance_1.setTransform(-67.3,175.1);

	this.instance_2 = new lib.mulan_jacket_3();
	this.instance_2.setTransform(-68.3,176.9);

	this.instance_3 = new lib.mulan_jacket_4();
	this.instance_3.setTransform(-69.2,172.2);

	this.instance_4 = new lib.mulan_jacket_5();
	this.instance_4.setTransform(-72.9,177.1);

	this.instance_5 = new lib.mulan_jacket_6();
	this.instance_5.setTransform(-73.5,177.1);

	this.instance_6 = new lib.mulan_jacket_7();
	this.instance_6.setTransform(-69.2,165.9);

	this.instance_7 = new lib.mulan_jacket_8();
	this.instance_7.setTransform(-68.1,177.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.8,178.1,197,176);
p.frameBounds = [rect, new cjs.Rectangle(-67.3,175.1,199,179), new cjs.Rectangle(-68.3,176.9,199,261), new cjs.Rectangle(-69.2,172.2,209,329), new cjs.Rectangle(-72.9,177.1,205,160), new cjs.Rectangle(-73.5,177.1,205,160), new cjs.Rectangle(-69.2,165.9,209,335), new cjs.Rectangle(-68.1,177.5,199,198), null];


(lib.mulan_jacket_7_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_jacket_7();
	this.instance.setTransform(-74.9,-66.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.9,-81.5,147.6,251.2);
p.frameBounds = [rect];


(lib.mulan_jacket_4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_jacket_4();
	this.instance.setTransform(-75.9,-63.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.9,-81.5,147.6,250);
p.frameBounds = [rect];


(lib.mulan_eyes_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.mulan_eyes_1();
	this.instance.setTransform(0,-1.1,0.36,0.36);

	this.instance_1 = new lib.mulan_eyes_2();
	this.instance_1.setTransform(0,-1.1,0.36,0.36);

	this.instance_2 = new lib.mulan_eyes_3();
	this.instance_2.setTransform(0,-1.1,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},58).to({state:[{t:this.instance_2}]},2).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance}]},2).wait(36));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,-1.1,59.4,38.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.mulan_dress_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.mulan_dress_1();
	this.instance.setTransform(50.2,-50);

	this.instance_1 = new lib.mulan_dress_2();
	this.instance_1.setTransform(62.2,-58.8);

	this.instance_2 = new lib.mulan_dress_3();
	this.instance_2.setTransform(62.1,-58.7);

	this.instance_3 = new lib.mulan_dress_4();
	this.instance_3.setTransform(56.6,-51.5);

	this.instance_4 = new lib.mulan_dress_5();
	this.instance_4.setTransform(23.4,-52.2);

	this.instance_5 = new lib.mulan_dress_6();
	this.instance_5.setTransform(63.4,-21.7);

	this.instance_6 = new lib.mulan_dress_7();
	this.instance_6.setTransform(10.2,-59.1);

	this.instance_7 = new lib.mulan_dress_8();
	this.instance_7.setTransform(53.9,-53.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(50.2,-50,168,403);
p.frameBounds = [rect, new cjs.Rectangle(62.2,-58.8,139,272), new cjs.Rectangle(62.1,-58.7,139,311), new cjs.Rectangle(56.6,-51.5,157,419), new cjs.Rectangle(23.4,-52.2,214,447), new cjs.Rectangle(63.4,-21.7,139,257), new cjs.Rectangle(10.2,-59.1,191,288), new cjs.Rectangle(53.9,-53.2,160,396), null];


(lib.mulan_dress_6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_dress_6();
	this.instance.setTransform(-40.4,-63.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40.4,-81.5,109.6,199.2);
p.frameBounds = [rect];


(lib.mulan_bottom_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.mulan_bottom_1();
	this.instance.setTransform(-44.2,36.2);

	this.instance_1 = new lib.mulan_bottom_2();
	this.instance_1.setTransform(-43,36);

	this.instance_2 = new lib.mulan_bottom_3();
	this.instance_2.setTransform(-49.6,36);

	this.instance_3 = new lib.mulan_bottom_4();
	this.instance_3.setTransform(-43.1,36);

	this.instance_4 = new lib.mulan_bottom_5();
	this.instance_4.setTransform(-42.8,35.8);

	this.instance_5 = new lib.mulan_bottom_6();
	this.instance_5.setTransform(-43.1,36.3);

	this.instance_6 = new lib.mulan_bottom_7();
	this.instance_6.setTransform(-42.9,36.3);

	this.instance_7 = new lib.mulan_bottom_8();
	this.instance_7.setTransform(-42.8,35.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.2,36.2,120,114);
p.frameBounds = [rect, new cjs.Rectangle(-43,36,118,108), new cjs.Rectangle(-49.6,36,157,288), new cjs.Rectangle(-43.1,36,128,326), new cjs.Rectangle(-42.8,35.8,128,328), new cjs.Rectangle(-43.1,36.3,128,328), new cjs.Rectangle(-42.9,36.3,128,328), new cjs.Rectangle(-42.8,35.9,127,322), null];


(lib.mulan_bottom_8_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_bottom_8();
	this.instance.setTransform(-20.5,-71.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-81.5,89.7,237.1);
p.frameBounds = [rect];


(lib.mulan_bottom_7_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_bottom_7();
	this.instance.setTransform(-20.5,-71.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-81.5,90.4,241.3);
p.frameBounds = [rect];


(lib.mulan_bottom_6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_bottom_6();
	this.instance.setTransform(-20.5,-71.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-81.5,90.4,241.3);
p.frameBounds = [rect];


(lib.mulan_bottom_5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_bottom_5();
	this.instance.setTransform(-20.5,-71.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-81.5,90.4,241.3);
p.frameBounds = [rect];


(lib.mulan_bottom_4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_bottom_4();
	this.instance.setTransform(-20.5,-71.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-81.5,90.4,239.9);
p.frameBounds = [rect];


(lib.mulan_bottom_3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_bottom_3();
	this.instance.setTransform(-20.5,-71.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-81.5,110.8,213.1);
p.frameBounds = [rect];


(lib.mulan_bottom_2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_bottom_2();
	this.instance.setTransform(-20.5,-71.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-81.5,89.7,86);
p.frameBounds = [rect];


(lib.mulan_bottom_1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_bottom_1();
	this.instance.setTransform(-20.5,-71.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-81.5,89.7,90.2);
p.frameBounds = [rect];


(lib.mulan_accessory_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.mulan_accessory_1();
	this.instance.setTransform(19,21,0.72,0.72);

	this.instance_1 = new lib.mulan_accessory_2();
	this.instance_1.setTransform(11.7,19.4,0.72,0.72);

	this.instance_2 = new lib.mulan_accessory_3();
	this.instance_2.setTransform(19.7,25.6,0.72,0.72);

	this.instance_3 = new lib.mulan_accessory_4();
	this.instance_3.setTransform(-73.7,22.3,0.72,0.72);

	this.instance_4 = new lib.mulan_accessory_5();
	this.instance_4.setTransform(18.8,23,0.72,0.72);

	this.instance_5 = new lib.mulan_accessory_6();
	this.instance_5.setTransform(-35.5,-11.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(19,21,41.8,31);
p.frameBounds = [rect, new cjs.Rectangle(11.7,19.4,54,208.8), new cjs.Rectangle(19.7,25.6,38.2,67.7), new cjs.Rectangle(-73.7,22.3,131.1,61.9), new cjs.Rectangle(18.8,23,54.7,53.3), new cjs.Rectangle(-35.5,-11.5,92.9,133.9), null];


(lib.indicator_part_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_0_img();
	this.instance.setTransform(-200,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-30,400,60);
p.frameBounds = [rect];


(lib.indicator_part_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_4_img();
	this.instance.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.indicator_part_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_3_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,360,32);
p.frameBounds = [rect];


(lib.indicator_part_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,360,32);
p.frameBounds = [rect];


(lib.indicator_part_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,360,32);
p.frameBounds = [rect];


(lib.hanger_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hanger();
	this.instance.setTransform(-46.8,-31.6,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46.8,-31.6,88.9,50.7);
p.frameBounds = [rect];


(lib.elsa_top_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.elsa_top_1();
	this.instance.setTransform(2.8,39.7);

	this.instance_1 = new lib.elsa_top_2();
	this.instance_1.setTransform(-3.1,39.4);

	this.instance_2 = new lib.elsa_top_3();
	this.instance_2.setTransform(3.3,39.8);

	this.instance_3 = new lib.elsa_top_4();
	this.instance_3.setTransform(3.2,41.7);

	this.instance_4 = new lib.elsa_top_5();
	this.instance_4.setTransform(-1.2,38.5);

	this.instance_5 = new lib.elsa_top_6();
	this.instance_5.setTransform(3,42);

	this.instance_6 = new lib.elsa_top_7();
	this.instance_6.setTransform(-3,41.8);

	this.instance_7 = new lib.elsa_top_8();
	this.instance_7.setTransform(19.5,38.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

	// Слой 2
	this.instance_8 = new lib.elsa_top_4_1();
	this.instance_8.setTransform(14.5,64.8);

	this.instance_9 = new lib.elsa_top_5_1();
	this.instance_9.setTransform(17.5,58.5);

	this.instance_10 = new lib.elsa_top_8_1();
	this.instance_10.setTransform(16.4,65.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_8}]},3).to({state:[{t:this.instance_9}]},1).to({state:[]},1).to({state:[{t:this.instance_10}]},2).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2.8,39.7,125,148);
p.frameBounds = [rect, new cjs.Rectangle(-3.1,39.4,146,164), new cjs.Rectangle(3.3,39.8,125,139), new cjs.Rectangle(3.2,41.7,127,178), new cjs.Rectangle(-1.2,38.5,139,149), new cjs.Rectangle(3,42,124,146), new cjs.Rectangle(-3,41.8,160,189), new cjs.Rectangle(16.4,38.8,90.1,122), null];


(lib.elsa_shoes_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.elsa_shoes_1();
	this.instance.setTransform(-18.4,72.6,0.72,0.72);

	this.instance_1 = new lib.elsa_shoes_2();
	this.instance_1.setTransform(-18.3,66.7,0.72,0.72);

	this.instance_2 = new lib.elsa_shoes_3();
	this.instance_2.setTransform(-18.1,53,0.72,0.72);

	this.instance_3 = new lib.elsa_shoes_4();
	this.instance_3.setTransform(-18.4,55.3,0.72,0.72);

	this.instance_4 = new lib.elsa_shoes_5();
	this.instance_4.setTransform(-19.5,70.9,0.72,0.72);

	this.instance_5 = new lib.elsa_shoes_6();
	this.instance_5.setTransform(-17.1,69.6,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18.4,72.6,107.3,67);
p.frameBounds = [rect, new cjs.Rectangle(-18.3,66.7,107.3,75.6), new cjs.Rectangle(-18.1,53,105.9,85.7), new cjs.Rectangle(-18.4,55.3,107.3,81.4), new cjs.Rectangle(-19.5,70.9,107.3,67), new cjs.Rectangle(-17.1,69.6,105.9,67), null];


(lib.elsa_mask_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.elsa_mask_1();
	this.instance.setTransform(-37.5,181.7,0.72,0.72);

	this.instance_1 = new lib.elsa_mask_2();
	this.instance_1.setTransform(-37.6,181.4,0.72,0.72);

	this.instance_2 = new lib.elsa_mask_3();
	this.instance_2.setTransform(-37.5,181.5,0.72,0.72);

	this.instance_3 = new lib.elsa_mask_4();
	this.instance_3.setTransform(-37.6,184.4,0.72,0.72);

	this.instance_4 = new lib.elsa_mask_5();
	this.instance_4.setTransform(-37.3,181.7,0.72,0.72);

	this.instance_5 = new lib.elsa_mask_6();
	this.instance_5.setTransform(-37.5,181.4,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.5,181.7,90,64.8);
p.frameBounds = [rect, new cjs.Rectangle(-37.6,181.4,90,64.8), new cjs.Rectangle(-37.5,181.5,90,66.3), new cjs.Rectangle(-37.6,184.4,90,63.4), new cjs.Rectangle(-37.3,181.7,90,66.3), new cjs.Rectangle(-37.5,181.4,90,64.8), null];


(lib.elsa_jacket_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.elsa_jacket_1();
	this.instance.setTransform(-38.1,104);

	this.instance_1 = new lib.elsa_jacket_2();
	this.instance_1.setTransform(-47,100.4);

	this.instance_2 = new lib.elsa_jacket_3();
	this.instance_2.setTransform(-10.1,108.5);

	this.instance_3 = new lib.elsa_jacket_4();
	this.instance_3.setTransform(-45.7,96.3);

	this.instance_4 = new lib.elsa_jacket_5();
	this.instance_4.setTransform(-46.7,99.9);

	this.instance_5 = new lib.elsa_jacket_6();
	this.instance_5.setTransform(-39.8,107.2);

	this.instance_6 = new lib.elsa_jacket_7();
	this.instance_6.setTransform(-38.1,104.5);

	this.instance_7 = new lib.elsa_jacket_8();
	this.instance_7.setTransform(-11.9,106.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-38.1,104,167,204);
p.frameBounds = [rect, new cjs.Rectangle(-47,100.4,189,351), new cjs.Rectangle(-10.1,108.5,102,229), new cjs.Rectangle(-45.7,96.3,191,282), new cjs.Rectangle(-46.7,99.9,189,351), new cjs.Rectangle(-39.8,107.2,176,202), new cjs.Rectangle(-38.1,104.5,167,204), new cjs.Rectangle(-11.9,106.8,99,154), null];


(lib.elsa_eyes_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.elsa_eyes_1();
	this.instance.setTransform(-2.2,-0.4,0.36,0.36);

	this.instance_1 = new lib.elsa_eyes_2();
	this.instance_1.setTransform(-2.2,-0.4,0.36,0.36);

	this.instance_2 = new lib.elsa_eyes_3();
	this.instance_2.setTransform(-2.2,-0.4,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},109).to({state:[{t:this.instance_2}]},2).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance}]},2).wait(34));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-2.2,-0.4,88.6,20.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.elsa_dress_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.elsa_dress_1();
	this.instance.setTransform(16.1,52.9);

	this.instance_1 = new lib.elsa_dress_2();
	this.instance_1.setTransform(5,52.5);

	this.instance_2 = new lib.elsa_dress_3();
	this.instance_2.setTransform(10.3,53);

	this.instance_3 = new lib.elsa_dress_4();
	this.instance_3.setTransform(-6.8,52.5);

	this.instance_4 = new lib.elsa_dress_5();
	this.instance_4.setTransform(9.3,49.1);

	this.instance_5 = new lib.elsa_dress_6();
	this.instance_5.setTransform(11.3,51.8);

	this.instance_6 = new lib.elsa_dress_7();
	this.instance_6.setTransform(9.1,87.8);

	this.instance_7 = new lib.elsa_dress_8();
	this.instance_7.setTransform(12.2,53.4,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(16.1,52.9,130,275);
p.frameBounds = [rect, new cjs.Rectangle(5,52.5,135,390), new cjs.Rectangle(10.3,53,157,292), new cjs.Rectangle(-6.8,52.5,145,418), new cjs.Rectangle(9.3,49.1,138,285), new cjs.Rectangle(11.3,51.8,155,337), new cjs.Rectangle(9.1,87.8,163,230), new cjs.Rectangle(12.2,53.4,154.5,334.5), null];


(lib.elsa_bottom_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.elsa_bottom_1();
	this.instance.setTransform(-6.1,4.6);

	this.instance_1 = new lib.elsa_bottom_2();
	this.instance_1.setTransform(-7.7,5.4);

	this.instance_2 = new lib.elsa_bottom_3();
	this.instance_2.setTransform(8.4,5.4);

	this.instance_3 = new lib.elsa_bottom_4();
	this.instance_3.setTransform(-7.9,4.8);

	this.instance_4 = new lib.elsa_bottom_5();
	this.instance_4.setTransform(-14.3,4.9);

	this.instance_5 = new lib.elsa_bottom_6();
	this.instance_5.setTransform(-7.6,5);

	this.instance_6 = new lib.elsa_bottom_7();
	this.instance_6.setTransform(-7.7,4.9);

	this.instance_7 = new lib.elsa_bottom_8();
	this.instance_7.setTransform(8.5,4.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-6.1,4.6,123,283);
p.frameBounds = [rect, new cjs.Rectangle(-7.7,5.4,125,270), new cjs.Rectangle(8.4,5.4,110,104), new cjs.Rectangle(-7.9,4.8,126,282), new cjs.Rectangle(-14.3,4.9,133,269), new cjs.Rectangle(-7.6,5,124,282), new cjs.Rectangle(-7.7,4.9,125,282), new cjs.Rectangle(8.5,4.7,110,104), null];


(lib.elsa_bottom_8_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_bottom_8();
	this.instance.setTransform(-16.8,-62.1,0.813,0.813);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,92.4,104);
p.frameBounds = [rect];


(lib.elsa_bottom_7_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_bottom_7();
	this.instance.setTransform(-30.8,-62.1,0.813,0.813);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30.8,-81.5,101.7,248.7);
p.frameBounds = [rect];


(lib.elsa_bottom_6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_bottom_6();
	this.instance.setTransform(-30.8,-62.1,0.813,0.813);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30.8,-81.5,100.8,248.7);
p.frameBounds = [rect];


(lib.elsa_bottom_5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_bottom_5();
	this.instance.setTransform(-34.8,-62.1,0.813,0.813);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-34.8,-81.5,108.2,238.1);
p.frameBounds = [rect];


(lib.elsa_bottom_4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_bottom_4();
	this.instance.setTransform(-30.8,-62.1,0.813,0.813);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30.8,-81.5,102.5,248.7);
p.frameBounds = [rect];


(lib.elsa_bottom_3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_bottom_3();
	this.instance.setTransform(-19.8,-62.1,0.813,0.813);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89.4,104);
p.frameBounds = [rect];


(lib.elsa_bottom_2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_bottom_2();
	this.instance.setTransform(-30.8,-62.1,0.813,0.813);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30.8,-81.5,101.7,238.9);
p.frameBounds = [rect];


(lib.elsa_bottom_1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_bottom_1();
	this.instance.setTransform(-30.8,-62.1,0.813,0.813);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30.8,-81.5,100,249.5);
p.frameBounds = [rect];


(lib.elsa_accessory_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.elsa_accessory_1();
	this.instance.setTransform(131.3,202.2,0.72,0.72);

	this.instance_1 = new lib.elsa_accessory_2();
	this.instance_1.setTransform(142.9,189.4,0.72,0.72);

	this.instance_2 = new lib.elsa_accessory_3();
	this.instance_2.setTransform(66.6,33.7,0.72,0.72);

	this.instance_3 = new lib.elsa_accessory_4();
	this.instance_3.setTransform(39.5,-4.4,0.72,0.72);

	this.instance_4 = new lib.elsa_accessory_5();
	this.instance_4.setTransform(65.6,28.2,0.72,0.72);

	this.instance_5 = new lib.elsa_accessory_6();
	this.instance_5.setTransform(59.2,36.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(131.3,202.2,138.3,241.9);
p.frameBounds = [rect, new cjs.Rectangle(142.9,189.4,85.7,71.3), new cjs.Rectangle(66.6,33.7,31.7,44.7), new cjs.Rectangle(39.5,-4.4,65.5,78.5), new cjs.Rectangle(65.6,28.2,36,29.5), new cjs.Rectangle(59.2,36.3,42.5,101.5), null];


(lib.check_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.check_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.body_pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.body_pointer_img();
	this.instance.setTransform(-55,-55,0.916,0.916);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.ariel_top_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.ariel_top_1();
	this.instance.setTransform(22.8,10);

	this.instance_1 = new lib.ariel_top_2();
	this.instance_1.setTransform(22.9,9.1);

	this.instance_2 = new lib.ariel_top_3();
	this.instance_2.setTransform(22.8,17.3);

	this.instance_3 = new lib.ariel_top_4();
	this.instance_3.setTransform(23.9,7.1);

	this.instance_4 = new lib.ariel_top_5();
	this.instance_4.setTransform(22.9,11.2);

	this.instance_5 = new lib.ariel_top_6();
	this.instance_5.setTransform(23.9,5.1);

	this.instance_6 = new lib.ariel_top_7();
	this.instance_6.setTransform(23,9.1);

	this.instance_7 = new lib.ariel_top_8();
	this.instance_7.setTransform(22.5,9.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(22.8,10,85,101);
p.frameBounds = [rect, new cjs.Rectangle(22.9,9.1,112,141), new cjs.Rectangle(22.8,17.3,159,153), new cjs.Rectangle(23.9,7.1,153,157), new cjs.Rectangle(22.9,11.2,87,139), new cjs.Rectangle(23.9,5.1,106,137), new cjs.Rectangle(23,9.1,153,154), new cjs.Rectangle(22.5,9.2,112,101), null];


(lib.ariel_shoes_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.ariel_shoes_1();
	this.instance.setTransform(6.3,39.4,0.72,0.72);

	this.instance_1 = new lib.ariel_shoes_2();
	this.instance_1.setTransform(11.5,56.7,0.72,0.72);

	this.instance_2 = new lib.ariel_shoes_3();
	this.instance_2.setTransform(6.3,56,0.72,0.72);

	this.instance_3 = new lib.ariel_shoes_4();
	this.instance_3.setTransform(11.4,56.4,0.72,0.72);

	this.instance_4 = new lib.ariel_shoes_5();
	this.instance_4.setTransform(10.2,35.6,0.72,0.72);

	this.instance_5 = new lib.ariel_shoes_6();
	this.instance_5.setTransform(11.4,56.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(6.3,39.4,139,103.7);
p.frameBounds = [rect, new cjs.Rectangle(11.5,56.7,134.7,82.8), new cjs.Rectangle(6.3,56,141.9,87.1), new cjs.Rectangle(11.4,56.4,134.7,82.8), new cjs.Rectangle(10.2,35.6,135.4,103.7), new cjs.Rectangle(11.4,56.7,134.7,82.8), null];


(lib.ariel_mask_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.ariel_mask_1();
	this.instance.setTransform(-200.6,73.3,0.72,0.72);

	this.instance_1 = new lib.ariel_mask_2();
	this.instance_1.setTransform(-200.7,71.8,0.72,0.72);

	this.instance_2 = new lib.ariel_mask_3();
	this.instance_2.setTransform(-200.5,69.3,0.72,0.72);

	this.instance_3 = new lib.ariel_mask_4();
	this.instance_3.setTransform(-200.8,65.8,0.72,0.72);

	this.instance_4 = new lib.ariel_mask_5();
	this.instance_4.setTransform(-200.5,49,0.72,0.72);

	this.instance_5 = new lib.ariel_mask_6();
	this.instance_5.setTransform(-200.5,71.9,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200.6,73.3,74.9,67.7);
p.frameBounds = [rect, new cjs.Rectangle(-200.7,71.8,74.2,82.1), new cjs.Rectangle(-200.5,69.3,74.9,67), new cjs.Rectangle(-200.8,65.8,76.3,75.6), new cjs.Rectangle(-200.5,49,93.6,91.5), new cjs.Rectangle(-200.5,71.9,74.9,72), null];


(lib.ariel_jacket_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.ariel_jacket_1();
	this.instance.setTransform(12.8,105.8);

	this.instance_1 = new lib.ariel_jacket_2();
	this.instance_1.setTransform(-17.6,104.8);

	this.instance_2 = new lib.ariel_jacket_3();
	this.instance_2.setTransform(10.3,99.6);

	this.instance_3 = new lib.ariel_jacket_4();
	this.instance_3.setTransform(4.2,114.8);

	this.instance_4 = new lib.ariel_jacket_5();
	this.instance_4.setTransform(10,102.8);

	this.instance_5 = new lib.ariel_jacket_6();
	this.instance_5.setTransform(-18.1,104.9);

	this.instance_6 = new lib.ariel_jacket_7();
	this.instance_6.setTransform(4.1,115);

	this.instance_7 = new lib.ariel_jacket_8();
	this.instance_7.setTransform(12.6,106.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(12.8,105.8,166,184);
p.frameBounds = [rect, new cjs.Rectangle(-17.6,104.8,190,320), new cjs.Rectangle(10.3,99.6,164,174), new cjs.Rectangle(4.2,114.8,170,205), new cjs.Rectangle(10,102.8,164,170), new cjs.Rectangle(-18.1,104.9,190,320), new cjs.Rectangle(4.1,115,170,205), new cjs.Rectangle(12.6,106.1,166,184), null];


(lib.ariel_eyes_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.ariel_eyes_1();
	this.instance.setTransform(-10.7,-4.8,0.36,0.36);

	this.instance_1 = new lib.ariel_eyes_2();
	this.instance_1.setTransform(-10.7,-4.8,0.36,0.36);

	this.instance_2 = new lib.ariel_eyes_3();
	this.instance_2.setTransform(-10.7,-4.8,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},33).to({state:[{t:this.instance_2}]},2).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance}]},2).wait(84));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10.7,-4.8,63.7,33.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.ariel_dress_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.ariel_dress_1();
	this.instance.setTransform(57.3,24);

	this.instance_1 = new lib.ariel_dress_2();
	this.instance_1.setTransform(19.2,26.2);

	this.instance_2 = new lib.ariel_dress_3();
	this.instance_2.setTransform(45,23.9);

	this.instance_3 = new lib.ariel_dress_4();
	this.instance_3.setTransform(43.3,25.7);

	this.instance_4 = new lib.ariel_dress_5();
	this.instance_4.setTransform(55.3,22);

	this.instance_5 = new lib.ariel_dress_6();
	this.instance_5.setTransform(47.3,21.8);

	this.instance_6 = new lib.ariel_dress_7();
	this.instance_6.setTransform(56.9,59.5);

	this.instance_7 = new lib.ariel_dress_8();
	this.instance_7.setTransform(53,36.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(57.3,24,98,237);
p.frameBounds = [rect, new cjs.Rectangle(19.2,26.2,147,357), new cjs.Rectangle(45,23.9,113,334), new cjs.Rectangle(43.3,25.7,126,229), new cjs.Rectangle(55.3,22,115,246), new cjs.Rectangle(47.3,21.8,126,235), new cjs.Rectangle(56.9,59.5,99,261), new cjs.Rectangle(53,36.8,157,219), null];


(lib.ariel_bottom_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.ariel_bottom_1();
	this.instance.setTransform(46.6,-2.8);

	this.instance_1 = new lib.ariel_bottom_2();
	this.instance_1.setTransform(43.3,-2.9);

	this.instance_2 = new lib.ariel_bottom_3();
	this.instance_2.setTransform(44.3,-3.1);

	this.instance_3 = new lib.ariel_bottom_4();
	this.instance_3.setTransform(43.6,-2.9);

	this.instance_4 = new lib.ariel_bottom_5();
	this.instance_4.setTransform(44.3,-3);

	this.instance_5 = new lib.ariel_bottom_6();
	this.instance_5.setTransform(43.6,-2.9);

	this.instance_6 = new lib.ariel_bottom_7();
	this.instance_6.setTransform(44.8,-3.6);

	this.instance_7 = new lib.ariel_bottom_8();
	this.instance_7.setTransform(43.1,-2.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(46.6,-2.8,93,280);
p.frameBounds = [rect, new cjs.Rectangle(43.3,-2.9,97,92), new cjs.Rectangle(44.3,-3.1,96,253), new cjs.Rectangle(43.6,-2.9,97,291), new cjs.Rectangle(44.3,-3,96,253), new cjs.Rectangle(43.6,-2.9,96,280), new cjs.Rectangle(44.8,-3.6,96,88), new cjs.Rectangle(43.1,-2.6,97,291), null];


(lib.ariel_accessory_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.ariel_accessory_1();
	this.instance.setTransform(61.3,2.2,0.72,0.72);

	this.instance_1 = new lib.ariel_accessory_2();
	this.instance_1.setTransform(48.1,5.4,0.72,0.72);

	this.instance_2 = new lib.ariel_accessory_3();
	this.instance_2.setTransform(48.1,4.2,0.72,0.72);

	this.instance_3 = new lib.ariel_accessory_4();
	this.instance_3.setTransform(163.3,144.8,0.72,0.72);

	this.instance_4 = new lib.ariel_accessory_5();
	this.instance_4.setTransform(58.4,-0.4,0.72,0.72);

	this.instance_5 = new lib.ariel_accessory_6();
	this.instance_5.setTransform(42.5,3.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(61.3,2.2,33.1,33.9);
p.frameBounds = [rect, new cjs.Rectangle(48.1,5.4,52.6,41.1), new cjs.Rectangle(48.1,4.2,51.1,56.2), new cjs.Rectangle(163.3,144.8,84.3,187.9), new cjs.Rectangle(58.4,-0.4,38.2,28.1), new cjs.Rectangle(42.5,3.3,54,113.1), null];


(lib.arie_dress_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_dress_7();
	this.instance.setTransform(-8.8,-59.8,0.838,0.838);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,94,240.5);
p.frameBounds = [rect];


(lib.arie_bottom_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_bottom_8();
	this.instance.setTransform(-12.8,-67.2,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,259.7);
p.frameBounds = [rect];


(lib.arie_bottom_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_bottom_7();
	this.instance.setTransform(-12.8,-67.2,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,88.5);
p.frameBounds = [rect];


(lib.arie_bottom_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_bottom_6();
	this.instance.setTransform(-12.8,-67.2,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,250.4);
p.frameBounds = [rect];


(lib.arie_bottom_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_bottom_5();
	this.instance.setTransform(-12.8,-67.2,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,227.6);
p.frameBounds = [rect];


(lib.arie_bottom_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_bottom_4();
	this.instance.setTransform(-12.8,-67.2,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,259.7);
p.frameBounds = [rect];


(lib.arie_bottom_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_bottom_3();
	this.instance.setTransform(-12.8,-67.2,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,227.6);
p.frameBounds = [rect];


(lib.arie_bottom_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_bottom_2();
	this.instance.setTransform(-12.8,-67.2,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,91.9);
p.frameBounds = [rect];


(lib.arie_bottom_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_bottom_1();
	this.instance.setTransform(-12.8,-67.2,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(-19.8,-81.5,0.461,0.461);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,250.4);
p.frameBounds = [rect];


(lib.animation_rubbing_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.animation_rubbing_2_img();
	this.instance.setTransform(-40,-50);

	this.instance_1 = new lib.animation_rubbing_3_img();
	this.instance_1.setTransform(-40,-50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},5).wait(5));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-50,80,100);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_rubbing_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.animation_rubbing_1_img();
	this.instance.setTransform(-90,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-50,180,100);
p.frameBounds = [rect];


(lib.accessory_6_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// ariel_accessory_6.png
	this.instance = new lib.ariel_accessory_6();
	this.instance.setTransform(-53,18);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-49,0,0.317,0.317);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AovOhIAe3oIGBlXIE/gCIGBG9Ir0WEg");
	this.shape.setTransform(-1.1,87);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.2,-6,112.1,186);
p.frameBounds = [rect];


(lib.accessory_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_accessory_6.png
	this.instance = new lib.tiana_accessory_6();
	this.instance.setTransform(-41,18,0.806,0.806);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-58,-1,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58,-1,112,115);
p.frameBounds = [rect];


(lib.accessory_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// elsa_accessory_6.png
	this.instance = new lib.elsa_accessory_6();
	this.instance.setTransform(-33,22);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-58,0,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApQm7IGpmUIEkABIHUGkIpCT5IkzABg");
	this.shape.setTransform(-0.6,81.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.9,-3.4,118.7,169.8);
p.frameBounds = [rect];


(lib.accessory_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_accessory_6_for_closet.png
	this.instance = new lib.mulan_accessory_6_for_closet();
	this.instance.setTransform(-29,13,0.86,0.754);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-59,0,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXK8IAA13ISvAAIAAV3g");
	this.shape.setTransform(-2.5,54.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62.5,-15.5,120,140);
p.frameBounds = [rect];


(lib.accessory_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// ariel_accessory_5.png
	this.instance = new lib.ariel_accessory_5();
	this.instance.setTransform(-33,14);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-50,0,0.317,0.317);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJXIAAyuIPnAAIAASug");
	this.shape.setTransform(-2.5,46.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-52.5,-13.5,100,120);
p.frameBounds = [rect];


(lib.accessory_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_accessory_5.png
	this.instance = new lib.tiana_accessory_5();
	this.instance.setTransform(-29,19);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-58,-1,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58,-1,112,115);
p.frameBounds = [rect];


(lib.accessory_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// elsa_accessory_5.png
	this.instance = new lib.elsa_accessory_5();
	this.instance.setTransform(-24.6,-44.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-56,-57.5,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXJYIAAyvISvAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.accessory_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_accessory_5.png
	this.instance = new lib.mulan_accessory_5();
	this.instance.setTransform(-29,13,0.921,0.921);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-58,-1,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXK8IAA13ISvAAIAAV3g");
	this.shape.setTransform(-2.5,54.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62.5,-15.5,120,140);
p.frameBounds = [rect];


(lib.accessory_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_accessory_4();
	this.instance.setTransform(-46.3,-103.3,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("An0uDICKjLIKaDbIDFFdIi1YYIlMBMg");
	this.shape.setTransform(0.1,-0.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-110.5,100.3,220.6);
p.frameBounds = [rect];


(lib.accessory_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_accessory_4.png
	this.instance = new lib.tiana_accessory_4();
	this.instance.setTransform(-36,17);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-58,-1,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApIlsIHDmDIEOACIHAGBImyRRInyALg");
	this.shape.setTransform(-1.2,73.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.7,-2.1,117.1,151.1);
p.frameBounds = [rect];


(lib.accessory_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// elsa_accessory_4fc.png
	this.instance = new lib.elsa_accessory_4fc();
	this.instance.setTransform(-35,-41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-56,-57.5,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXJYIAAyvISvAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.accessory_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_accessory_4_for_closet.png
	this.instance = new lib.mulan_accessory_4_for_closet();
	this.instance.setTransform(-28,17,0.953,0.953);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-59,-1,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXK8IAA13ISvAAIAAV3g");
	this.shape.setTransform(-2.5,54.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62.5,-15.5,120,140);
p.frameBounds = [rect];


(lib.accessory_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// ariel_accessory_3.png
	this.instance = new lib.ariel_accessory_3();
	this.instance.setTransform(-45.6,-31.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-47.5,-48.8,0.317,0.317);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJXIAAytIPnAAIAAStg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.accessory_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_accessory_3.png
	this.instance = new lib.tiana_accessory_3();
	this.instance.setTransform(-37,26,0.763,0.763);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-57,-1,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57,-1,112,115);
p.frameBounds = [rect];


(lib.accessory_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// elsa_accessory_3.png
	this.instance = new lib.elsa_accessory_3();
	this.instance.setTransform(-22.1,-43.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-56,-57.5,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXJYIAAyvISvAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.accessory_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_accessory_3.png
	this.instance = new lib.mulan_accessory_3();
	this.instance.setTransform(-28,19);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-57,-1,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXK8IAA13ISvAAIAAV3g");
	this.shape.setTransform(-2.5,54.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62.5,-15.5,120,140);
p.frameBounds = [rect];


(lib.accessory_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// ariel_accessory_2.png
	this.instance = new lib.ariel_accessory_2();
	this.instance.setTransform(-46.5,-30.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-47.5,-48.8,0.317,0.317);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJXIAAytIPnAAIAAStg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.accessory_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_accessory_2.png
	this.instance = new lib.tiana_accessory_2();
	this.instance.setTransform(-28,21);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-57,0,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AppktIH4nVIFfAAIF8GrIlWQqIm7Awg");
	this.shape.setTransform(-4,72.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.9,-4.3,123.8,154.3);
p.frameBounds = [rect];


(lib.accessory_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_accessory_2();
	this.instance.setTransform(-59.5,-49.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AjpFdImPp4IChjBILyhSIFREDIANCFIn3LVg");
	this.shape.setTransform(-2.2,0.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.5,-55.1,126.6,112);
p.frameBounds = [rect];


(lib.accessory_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_accessory_2.png
	this.instance = new lib.mulan_accessory_2();
	this.instance.setTransform(-30,13,0.813,0.813);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-58,0,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApHtmIGQnHIGTAAIFsHhMgFdAhwIm+AKg");
	this.shape.setTransform(-2.9,121.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-61.3,-11.5,116.9,265.3);
p.frameBounds = [rect];


(lib.accessory_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// ariel_accessory_1.png
	this.instance = new lib.ariel_accessory_1();
	this.instance.setTransform(-24,-34.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-47.5,-48.8,0.317,0.317);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJXIAAytIPnAAIAAStg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.accessory_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_accessory_1.png
	this.instance = new lib.tiana_accessory_1();
	this.instance.setTransform(-29,13);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-59,0,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aoym3IGvmDIEygBIGEGBImgT1IlHABg");
	this.shape.setTransform(-3.3,80.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.7,-2.1,112.8,166.1);
p.frameBounds = [rect];


(lib.accessory_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_accessory_1();
	this.instance.setTransform(-62,-108.5,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnpQ9Iix2NIDGsfII2AsIIqJ5IAPGhIulSZg");
	this.shape.setTransform(-1.1,0.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67.8,-112.8,133.5,227.3);
p.frameBounds = [rect];


(lib.accessory_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_accessory_1.png
	this.instance = new lib.mulan_accessory_1();
	this.instance.setTransform(-30,18);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mannequin3.png
	this.instance_1 = new lib.mannequin3();
	this.instance_1.setTransform(-59,-1,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXK8IAA13ISvAAIAAV3g");
	this.shape.setTransform(-2.5,54.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62.5,-15.5,120,140);
p.frameBounds = [rect];


(lib.curtain_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_2_img();
	this.instance.setTransform(-290,-290);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-290,-290,580,580);
p.frameBounds = [rect];


(lib.curtain_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.curtain_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.copyright_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.copyright_img();
	this.instance.setTransform(-250,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-150,500,300);
p.frameBounds = [rect];


(lib.smoke_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// img
	this.instance = new lib.smoke_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.098)").s().p("Eg+fAu4MAAAhdvMB8/AAAMAAABdvg");
	this.shape.setTransform(400,150,1,0.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,800,300);
p.frameBounds = [rect];


(lib.photoflash_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AvnHzIAAvmIfOAAIAAPmg");
	this.shape.setTransform(50,50,0.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,100,100);
p.frameBounds = [rect];


(lib.photoflash_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// animation
	this.instance = new lib.photoflash_1_img();
	this.instance.setTransform(-94,-87,0.72,0.72);

	this.instance_1 = new lib.photoflash_2_img();
	this.instance_1.setTransform(-93,-92,0.72,0.72);

	this.instance_2 = new lib.photoflash_3_img();
	this.instance_2.setTransform(-95,-90,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_2}]},2).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance}]},2).to({state:[]},2).wait(5));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-94,-87,187.9,174.3);
p.frameBounds = [rect, rect, rect=new cjs.Rectangle(-93,-92,194.4,183.6), rect, rect=new cjs.Rectangle(-95,-90,190.8,180), rect, rect=new cjs.Rectangle(-93,-92,194.4,183.6), rect, rect=new cjs.Rectangle(-94,-87,187.9,174.3), rect, rect=null, rect, rect, rect, rect];


(lib.photoflash_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.2)").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.output_numbers_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// numbers
	this.instance = new lib.output_numbers_0_img();
	this.instance.setTransform(-20,-20);

	this.instance_1 = new lib.output_numbers_1_img();
	this.instance_1.setTransform(-20,-20);

	this.instance_2 = new lib.output_numbers_2_img();
	this.instance_2.setTransform(-20,-20);

	this.instance_3 = new lib.output_numbers_3_img();
	this.instance_3.setTransform(-20,-20);

	this.instance_4 = new lib.output_numbers_4_img();
	this.instance_4.setTransform(-20,-20);

	this.instance_5 = new lib.output_numbers_5_img();
	this.instance_5.setTransform(-20,-20);

	this.instance_6 = new lib.output_numbers_6_img();
	this.instance_6.setTransform(-20,-20);

	this.instance_7 = new lib.output_numbers_7_img();
	this.instance_7.setTransform(-20,-20);

	this.instance_8 = new lib.output_numbers_8_img();
	this.instance_8.setTransform(-20,-20);

	this.instance_9 = new lib.output_numbers_9_img();
	this.instance_9.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.track_move_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.track_move_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_1_img();
	this.instance.setTransform(-60,-60);

	this.instance_1 = new lib.sound_2_img();
	this.instance_1.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.remove_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// graph
	this.instance = new lib.remove_1_img();
	this.instance.setTransform(-35,-35,0.583,0.583);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FF0000").ss(5,2,0,3).p("AAAAAIBQBQABQhPIhQBPIhPhPAhPBQIBPhQ");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, null];


(lib.play_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_img();
	this.instance.setTransform(-85,-85,0.944,0.944);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect];


(lib.play_again_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_again_img();
	this.instance.setTransform(-85,-85,0.944,0.944);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect];


(lib.photo_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_img();
	this.instance.setTransform(-85,-85,0.945,0.945);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect];


(lib.next_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_2_img();
	this.instance.setTransform(-85,-85,0.944,0.944);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect];


(lib.more_games_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_img();
	this.instance.setTransform(-85,-85,0.944,0.944);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect];


(lib.logo_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.logo_2_img();
	this.instance.setTransform(-75,-250);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-250,150,500);
p.frameBounds = [rect];


(lib.logo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_1_img();
	this.instance.setTransform(-190,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-90,380,180);
p.frameBounds = [rect];


(lib.instruction_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_img();
	this.instance.setTransform(-140,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-60,280,120);
p.frameBounds = [rect, rect, rect, rect];


(lib.full_screen_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_1_img();
	this.instance.setTransform(-60,-60);

	this.instance_1 = new lib.full_screen_1_img();
	this.instance_1.setTransform(-35,-35,0.584,0.584);

	this.instance_2 = new lib.full_screen_2_img();
	this.instance_2.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.free_games_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_img();
	this.instance.setTransform(0,0,0.893,0.893);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,200,71.5);
p.frameBounds = [rect];


(lib.facebook_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_img();
	this.instance.setTransform(-100,-42,0.769,0.769);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.81,scaleY:0.81,x:-105,y:-44},0).wait(1).to({scaleX:0.77,scaleY:0.77,x:-100,y:-42},0).wait(1).to({scaleX:0.81,scaleY:0.81,x:-105,y:-44},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-42,200,84.6);
p.frameBounds = [rect, new cjs.Rectangle(-105,-44,210,88.9), new cjs.Rectangle(-100,-42,200,84.6), new cjs.Rectangle(-105,-44,210,88.9)];


(lib.Cursor = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"default":0});

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,153,0,0.008)").s().p("Aj2D3QhnhnAAiQQAAiPBnhnQBnhnCPAAQCQAABnBnQBnBnAACPQAACQhnBnQhnBniQAAQiPAAhnhng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect];


(lib.credits_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_img();
	this.instance.setTransform(-140,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-60,280,120);
p.frameBounds = [rect];


(lib.body_nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_img();
	this.instance.setTransform(-45,-45,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.banner_body_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pic
	this.instance = new lib.banner_2_img();
	this.instance.setTransform(-210,-210);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-210,420,420);
p.frameBounds = [rect];


(lib.banner_body_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pic
	this.instance = new lib.banner_1_img();
	this.instance.setTransform(-210,-210);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-210,420,420);
p.frameBounds = [rect];


(lib.redirect_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// image_1
	this.instance = new lib.redirect_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({alpha:0},10).wait(70).to({alpha:1},10).wait(1));

	// image_2
	this.instance_1 = new lib.redirect_2_mc();
	this.instance_1.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(29).to({alpha:1},10).wait(30).to({alpha:0},10).wait(41));

	// image_3
	this.instance_2 = new lib.redirect_3_mc();
	this.instance_2.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(69).to({alpha:1},10).wait(30).to({alpha:0},10).wait(1));

	// area
	this.instance_3 = new lib.redirect_6_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(120));

	// shadow
	this.instance_4 = new lib.redirect_6_mc();
	this.instance_4.setTransform(5,5);
	this.instance_4.alpha = 0.199;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-120,325,245);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.play_redirect_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_redirect_mc();
	this.instance.setTransform(0,0,0.778,0.778);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.83,scaleY:0.83},0).wait(1).to({scaleX:0.78,scaleY:0.78,alpha:0.801},0).wait(1).to({scaleX:0.83,scaleY:0.83,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect, new cjs.Rectangle(-75,-75,150,150), new cjs.Rectangle(-70,-70,140,140), new cjs.Rectangle(-75,-75,150,150)];


(lib.cancel_redirect_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.cancel_redirect_mc();
	this.instance.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.88,scaleY:0.88},0).wait(1).to({scaleX:0.83,scaleY:0.83,alpha:0.801},0).wait(1).to({scaleX:0.88,scaleY:0.88,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-50,200,100);
p.frameBounds = [rect, new cjs.Rectangle(-105,-52.5,210,105), new cjs.Rectangle(-100,-50,200,100), new cjs.Rectangle(-105,-52.5,210,105)];


(lib.preloader_33_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.preloader_32_mc();

	this.instance_1 = new lib.preloader_32_mc();

	this.instance_2 = new lib.preloader_32_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance,p:{x:0}}]},9).to({state:[{t:this.instance_1,p:{x:0}},{t:this.instance,p:{x:8}}]},10).to({state:[{t:this.instance_2},{t:this.instance_1,p:{x:8}},{t:this.instance,p:{x:16}}]},10).wait(11));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-2.5,-2.5,5,5), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-2.5,-2.5,13,5), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-2.5,-2.5,21,5), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_31_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// text
	this.instance = new lib.preloader_30_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// animation
	this.instance_1 = new lib.preloader_33_mc();
	this.instance_1.setTransform(62,6.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53,-9,106.1,18);
p.frameBounds = [rect];


(lib.preloader_29_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 15
	this.instance = new lib.preloader_5_tween("synched",0);
	this.instance.setTransform(10.8,0,0.011,0.011);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(74).to({_off:false},0).to({scaleX:1.83,scaleY:1.83,x:17.9},89,cjs.Ease.get(-1)).to({alpha:0},11,cjs.Ease.get(1)).wait(1));

	// Layer 14
	this.instance_1 = new lib.preloader_5_tween("synched",0);
	this.instance_1.setTransform(10.8,0,0.011,0.011);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(50).to({_off:false},0).to({scaleX:1.83,scaleY:1.83,x:17.9},89,cjs.Ease.get(-1)).to({alpha:0},11,cjs.Ease.get(1)).to({_off:true},1).wait(24));

	// Layer 13
	this.instance_2 = new lib.preloader_5_tween("synched",0);
	this.instance_2.setTransform(10.8,0,0.011,0.011);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(23).to({_off:false},0).to({scaleX:1.83,scaleY:1.83,x:17.9},89,cjs.Ease.get(-1)).to({alpha:0},11,cjs.Ease.get(1)).to({_off:true},1).wait(51));

	// Layer 1
	this.instance_3 = new lib.preloader_5_tween("synched",0);
	this.instance_3.setTransform(10.8,0,0.011,0.011);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:1.83,scaleY:1.83,x:17.9},89,cjs.Ease.get(-1)).to({alpha:0},11,cjs.Ease.get(1)).to({_off:true},1).wait(74));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(6.8,-4,8,8);
p.frameBounds = [rect, new cjs.Rectangle(6.8,-4,8.1,8.1), new cjs.Rectangle(6.5,-4.3,8.6,8.6), new cjs.Rectangle(6.1,-4.7,9.4,9.4), new cjs.Rectangle(5.5,-5.3,10.6,10.6), new cjs.Rectangle(4.8,-6,12.1,12.1), new cjs.Rectangle(3.9,-6.9,13.9,13.9), new cjs.Rectangle(2.9,-8,16,16), new cjs.Rectangle(1.6,-9.2,18.5,18.5), new cjs.Rectangle(0.2,-10.6,21.3,21.3), new cjs.Rectangle(-1.3,-12.2,24.4,24.4), new cjs.Rectangle(-3,-13.9,27.9,27.9), new cjs.Rectangle(-4.8,-15.8,31.7,31.7), new cjs.Rectangle(-6.9,-17.9,35.8,35.8), new cjs.Rectangle(-9.1,-20.1,40.2,40.2), new cjs.Rectangle(-11.5,-22.5,45,45), new cjs.Rectangle(-14,-25,50.1,50.1), new cjs.Rectangle(-16.7,-27.7,55.5,55.5), new cjs.Rectangle(-19.5,-30.6,61.3,61.3), new cjs.Rectangle(-22.6,-33.7,67.4,67.4), new cjs.Rectangle(-25.7,-36.9,73.8,73.8), new cjs.Rectangle(-29,-40.2,80.5,80.5), new cjs.Rectangle(-32.5,-43.8,87.6,87.6), new cjs.Rectangle(-36.2,-47.5,95,95), new cjs.Rectangle(-40.1,-51.4,102.8,102.8), new cjs.Rectangle(-44,-55.4,110.8,110.8), new cjs.Rectangle(-48.2,-59.6,119.2,119.2), new cjs.Rectangle(-52.5,-63.9,127.9,127.9), new cjs.Rectangle(-57,-68.5,137,137), new cjs.Rectangle(-61.6,-73.1,146.3,146.3), new cjs.Rectangle(-66.3,-78,156,156), new cjs.Rectangle(-71.4,-83,166.1,166.1), new cjs.Rectangle(-76.5,-88.2,176.5,176.5), new cjs.Rectangle(-81.8,-93.6,187.2,187.2), new cjs.Rectangle(-87.2,-99.1,198.2,198.2), new cjs.Rectangle(-92.8,-104.7,209.5,209.5), new cjs.Rectangle(-98.6,-110.6,221.2,221.2), new cjs.Rectangle(-104.5,-116.6,233.2,233.2), new cjs.Rectangle(-110.7,-122.8,245.6,245.6), new cjs.Rectangle(-116.9,-129.1,258.2,258.2), new cjs.Rectangle(-123.3,-135.6,271.2,271.2), new cjs.Rectangle(-130,-142.3,284.6,284.6), new cjs.Rectangle(-136.7,-149.1,298.2,298.2), new cjs.Rectangle(-143.6,-156.1,312.2,312.2), new cjs.Rectangle(-150.7,-163.2,326.5,326.5), new cjs.Rectangle(-157.9,-170.5,341.1,341.1), new cjs.Rectangle(-165.3,-178,356.1,356.1), new cjs.Rectangle(-172.8,-185.7,371.4,371.4), new cjs.Rectangle(-180.6,-193.5,387.1,387.1), new cjs.Rectangle(-188.5,-201.5,403,403), new cjs.Rectangle(-196.6,-209.6,419.3,419.3), new cjs.Rectangle(-204.8,-217.9,435.9,435.9), new cjs.Rectangle(-213.2,-226.4,452.9,452.9), new cjs.Rectangle(-221.7,-235,470.1,470.1), new cjs.Rectangle(-230.4,-243.8,487.7,487.7), new cjs.Rectangle(-239.3,-252.8,505.7,505.7), new cjs.Rectangle(-248.3,-261.9,523.9,523.9), new cjs.Rectangle(-257.5,-271.2,542.5,542.5), new cjs.Rectangle(-266.8,-280.7,561.4,561.4), new cjs.Rectangle(-276.4,-290.3,580.7,580.7), new cjs.Rectangle(-286.1,-300.1,600.3,600.3), new cjs.Rectangle(-295.9,-310.1,620.2,620.2), new cjs.Rectangle(-305.9,-320.2,640.4,640.4), new cjs.Rectangle(-316.1,-330.5,661,661), new cjs.Rectangle(-326.4,-340.9,681.9,681.9), new cjs.Rectangle(-336.9,-351.5,703.1,703.1), new cjs.Rectangle(-347.6,-362.3,724.7,724.7), new cjs.Rectangle(-358.5,-373.3,746.6,746.6), new cjs.Rectangle(-369.4,-384.3,768.7,768.7), new cjs.Rectangle(-380.6,-395.6,791.3,791.3), new cjs.Rectangle(-391.9,-407.1,814.2,814.2), new cjs.Rectangle(-403.4,-418.7,837.4,837.4), new cjs.Rectangle(-414.9,-430.4,860.9,860.9), new cjs.Rectangle(-426.7,-442.3,884.7,884.7), new cjs.Rectangle(-438.7,-454.4,908.9,908.9), new cjs.Rectangle(-450.8,-466.7,933.5,933.5), new cjs.Rectangle(-463.1,-479.1,958.3,958.3), new cjs.Rectangle(-475.6,-491.7,983.5,983.5), new cjs.Rectangle(-488.2,-504.5,1009,1009), new cjs.Rectangle(-500.9,-517.4,1034.8,1034.8), new cjs.Rectangle(-513.9,-530.5,1061,1061), new cjs.Rectangle(-527,-543.7,1087.4,1087.4), new cjs.Rectangle(-540.2,-557.1,1114.2,1114.2), new cjs.Rectangle(-553.6,-570.7,1141.4,1141.4), new cjs.Rectangle(-567.3,-584.4,1168.9,1168.9), new cjs.Rectangle(-581,-598.3,1196.7,1196.7), new cjs.Rectangle(-594.9,-612.4,1224.8,1224.8), new cjs.Rectangle(-609,-626.6,1253.3,1253.3), new cjs.Rectangle(-623.2,-641,1282.1,1282.1), rect=new cjs.Rectangle(-637.7,-655.6,1311.2,1311.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-488.2,-504.5,1009,1009), new cjs.Rectangle(-500.9,-517.4,1034.8,1034.8), new cjs.Rectangle(-513.9,-530.5,1061,1061), new cjs.Rectangle(-527,-543.7,1087.4,1087.4), new cjs.Rectangle(-540.2,-557.1,1114.2,1114.2), new cjs.Rectangle(-553.6,-570.7,1141.4,1141.4), new cjs.Rectangle(-567.3,-584.4,1168.9,1168.9), new cjs.Rectangle(-581,-598.3,1196.7,1196.7), new cjs.Rectangle(-594.9,-612.4,1224.8,1224.8), new cjs.Rectangle(-609,-626.6,1253.3,1253.3), new cjs.Rectangle(-623.2,-641,1282.1,1282.1), rect=new cjs.Rectangle(-637.7,-655.6,1311.2,1311.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-438.7,-454.4,908.9,908.9), new cjs.Rectangle(-450.8,-466.7,933.5,933.5), new cjs.Rectangle(-463.1,-479.1,958.3,958.3), new cjs.Rectangle(-475.6,-491.7,983.5,983.5), new cjs.Rectangle(-488.2,-504.5,1009,1009), new cjs.Rectangle(-500.9,-517.4,1034.8,1034.8), new cjs.Rectangle(-513.9,-530.5,1061,1061), new cjs.Rectangle(-527,-543.7,1087.4,1087.4), new cjs.Rectangle(-540.2,-557.1,1114.2,1114.2), new cjs.Rectangle(-553.6,-570.7,1141.4,1141.4), new cjs.Rectangle(-567.3,-584.4,1168.9,1168.9), new cjs.Rectangle(-581,-598.3,1196.7,1196.7), new cjs.Rectangle(-594.9,-612.4,1224.8,1224.8), new cjs.Rectangle(-609,-626.6,1253.3,1253.3), new cjs.Rectangle(-623.2,-641,1282.1,1282.1), rect=new cjs.Rectangle(-637.7,-655.6,1311.2,1311.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-475.6,-491.7,983.5,983.5), new cjs.Rectangle(-488.2,-504.5,1009,1009), new cjs.Rectangle(-500.9,-517.4,1034.8,1034.8), new cjs.Rectangle(-513.9,-530.5,1061,1061), new cjs.Rectangle(-527,-543.7,1087.4,1087.4), new cjs.Rectangle(-540.2,-557.1,1114.2,1114.2), new cjs.Rectangle(-553.6,-570.7,1141.4,1141.4), new cjs.Rectangle(-567.3,-584.4,1168.9,1168.9), new cjs.Rectangle(-581,-598.3,1196.7,1196.7), new cjs.Rectangle(-594.9,-612.4,1224.8,1224.8), new cjs.Rectangle(-609,-626.6,1253.3,1253.3), new cjs.Rectangle(-623.2,-641,1282.1,1282.1), rect=new cjs.Rectangle(-637.7,-655.6,1311.2,1311.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_28_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.preloader_27_mc();
	this.instance.setTransform(11.5,11.5,1,1,0,0,0,11.5,11.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.39,scaleY:0.39},19).to({alpha:0},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,23,23);
p.frameBounds = [rect, new cjs.Rectangle(0.4,0.4,22.3,22.3), new cjs.Rectangle(0.8,0.8,21.6,21.6), new cjs.Rectangle(1.2,1.2,20.8,20.8), new cjs.Rectangle(1.5,1.5,20.1,20.1), new cjs.Rectangle(1.9,1.9,19.3,19.3), new cjs.Rectangle(2.3,2.3,18.6,18.6), new cjs.Rectangle(2.6,2.6,17.8,17.8), new cjs.Rectangle(3,3,17.1,17.1), new cjs.Rectangle(3.4,3.4,16.3,16.3), new cjs.Rectangle(3.7,3.7,15.7,15.7), new cjs.Rectangle(4.1,4.1,14.9,14.9), new cjs.Rectangle(4.5,4.5,14.2,14.2), new cjs.Rectangle(4.8,4.8,13.4,13.4), new cjs.Rectangle(5.2,5.2,12.7,12.7), new cjs.Rectangle(5.6,5.6,12,12), new cjs.Rectangle(5.9,5.9,11.2,11.2), new cjs.Rectangle(6.3,6.3,10.5,10.5), new cjs.Rectangle(6.7,6.7,9.7,9.7), rect=new cjs.Rectangle(7,7,9,9), rect, rect, rect, rect, rect];


(lib.preloader_26_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.preloader_25_mc();
	this.instance.setTransform(18,18,1,1,0,0,0,18,18);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:18.6,regY:19.1,rotation:174,x:17.3,y:17,alpha:0},24).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,36,36);
p.frameBounds = [rect, new cjs.Rectangle(0.2,0.2,35.7,35.7), new cjs.Rectangle(0.6,0.6,34.9,34.9), new cjs.Rectangle(1.3,1.3,33.5,33.5), new cjs.Rectangle(2.2,2.3,31.5,31.5), new cjs.Rectangle(3.4,3.4,29.1,29.1), new cjs.Rectangle(4.8,4.8,26.1,26.1), new cjs.Rectangle(3.9,3.9,27.8,27.8), new cjs.Rectangle(2.5,2.5,30.5,30.5), new cjs.Rectangle(1.4,1.5,32.7,32.7), new cjs.Rectangle(0.5,0.6,34.3,34.3), new cjs.Rectangle(0,0,35.4,35.4), rect=new cjs.Rectangle(-0.4,-0.4,35.9,35.9), rect, new cjs.Rectangle(-0.1,-0.2,35.3,35.3), new cjs.Rectangle(0.4,0.4,34.1,34.1), new cjs.Rectangle(1.3,1.2,32.4,32.3), new cjs.Rectangle(2.4,2.3,30.1,30.1), new cjs.Rectangle(3.8,3.6,27.4,27.4), new cjs.Rectangle(4.1,3.9,26.6,26.6), new cjs.Rectangle(2.7,2.4,29.4,29.4), new cjs.Rectangle(1.4,1.3,31.8,31.8), new cjs.Rectangle(0.5,0.3,33.7,33.7), new cjs.Rectangle(-0.2,-0.5,35,35), new cjs.Rectangle(-1.7,-1.8,39.6,39.6)];


(lib.preloader_22_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.preloader_23_mc();
	this.instance.setTransform(1.6,2.6,0.235,0.235,0,0,0,4.3,4.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:4.2,scaleX:0.87,scaleY:0.87,rotation:157.5,x:2.3,y:3.3,alpha:0.607},0).wait(1).to({scaleX:1.32,scaleY:1.32,rotation:270,x:2.8,y:3.9,alpha:0.326},0).wait(1).to({scaleX:1.59,scaleY:1.59,rotation:337.5,x:3,y:4.2,alpha:0.158},0).wait(1).to({regX:4.3,scaleX:1.68,scaleY:1.68,rotation:360,x:3.2,y:4.4,alpha:0.102},0).wait(1).to({regX:4.2,scaleX:1.05,scaleY:1.05,x:2.8,y:4.1,alpha:0.079},0).wait(1).to({scaleX:0.6,scaleY:0.6,x:2.6,y:3.8,alpha:0.063},0).wait(1).to({scaleX:0.33,scaleY:0.33,x:2.5,y:3.7,alpha:0.054},0).wait(1).to({regX:4.3,scaleX:0.24,scaleY:0.24,y:3.6,alpha:0.051},0).wait(17));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.6,1.6,2,2);
p.frameBounds = [rect, new cjs.Rectangle(-1.5,-0.5,7.4,7.5), new cjs.Rectangle(-2.8,-1.8,11.2,11.3), new cjs.Rectangle(-3.7,-2.6,13.6,13.6), new cjs.Rectangle(-4.1,-2.9,14.3,14.3), new cjs.Rectangle(-1.6,-0.5,8.9,9), new cjs.Rectangle(0.2,1.2,5.1,5.1), new cjs.Rectangle(1.3,2.3,2.8,2.8), rect=new cjs.Rectangle(1.5,2.6,2,2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_19_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_18_mc();
	this.instance.setTransform(976,300,0.96,1,0,0,0,25,300);

	this.instance_1 = new lib.preloader_18_mc();
	this.instance_1.setTransform(880,300,0.96,1,0,0,0,25,300);

	this.instance_2 = new lib.preloader_18_mc();
	this.instance_2.setTransform(784,300,0.96,1,0,0,0,25,300);

	this.instance_3 = new lib.preloader_18_mc();
	this.instance_3.setTransform(688,300,0.96,1,0,0,0,25,300);

	this.instance_4 = new lib.preloader_18_mc();
	this.instance_4.setTransform(592,300,0.96,1,0,0,0,25,300);

	this.instance_5 = new lib.preloader_18_mc();
	this.instance_5.setTransform(496,300,0.96,1,0,0,0,25,300);

	this.instance_6 = new lib.preloader_18_mc();
	this.instance_6.setTransform(400,300,0.96,1,0,0,0,25,300);

	this.instance_7 = new lib.preloader_18_mc();
	this.instance_7.setTransform(304,300,0.96,1,0,0,0,25,300);

	this.instance_8 = new lib.preloader_18_mc();
	this.instance_8.setTransform(208,300,0.96,1,0,0,0,25,300);

	this.instance_9 = new lib.preloader_18_mc();
	this.instance_9.setTransform(112,300,0.96,1,0,0,0,25,300);

	this.instance_10 = new lib.preloader_18_mc();
	this.instance_10.setTransform(16,300,0.96,1,0,0,0,25,300);

	this.instance_11 = new lib.preloader_18_mc();
	this.instance_11.setTransform(-80,300,0.96,1,0,0,0,25,300);

	this.instance_12 = new lib.preloader_18_mc();
	this.instance_12.setTransform(-176,300,0.96,1,0,0,0,25,300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_17_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_19_mc();
	this.instance.setTransform(25,300,1,1,0,0,0,25,300);
	this.instance.alpha = 0.25;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.preloader_16_mc();
	this.instance_1.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AnzkrIPnAAQApABAmAKQAmALAiATQAhAUAcAbQAbAcAUAhQATAiALAmQAKAmABAoIAAAAQgBApgKAmQgLAmgTAiQgUAhgbAcQgcAbghAUQgiATgmALQgmAKgpABIvnAAQg+gBg2gXQg3gXgpgpQgpgpgXg3QgXg2gBg+IAAAAQABgoAKgmQALgmATgiQAUghAbgcQAcgbAhgUQAigTAmgLQAmgKApgBg");

	// animation
	this.instance = new lib.preloader_15_mc();
	this.instance.setTransform(-200,0,1,1,45);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:200},29).wait(71));

	// graph
	this.instance_1 = new lib.preloader_11_mc();

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// graph
	this.instance_2 = new lib.preloader_9_mc();

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

	// shadow
	this.instance_3 = new lib.preloader_14_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-40,180,80);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// text
	this.instance = new lib.preloader_31_mc();
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).to({_off:true},98).wait(1));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAUCWIgUgVIgSAVI0zAAQg+AAgsgsQgsgsAAg+QAAg9AsgsQAsgsA+AAIUzAAIASAVIATgVIUzAAQA+AAAsAsQAsAsAAA9QAAA+gsAsQgsAsg+AAg");

	// shadow
	this.instance_1 = new lib.preloader_6_mc();
	this.instance_1.setTransform(0,0,1,1,0,0,0,150,15);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// band
	this.instance_2 = new lib.preloader_5_mc();
	this.instance_2.setTransform(-300,0,1,1,0,0,0,150,15);

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:0},99).wait(1));

	// bg
	this.instance_3 = new lib.preloader_4_mc();
	this.instance_3.setTransform(-4,-4,1,1,0,0,0,146,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(100));

	// bg
	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(0,0,1,1,0,0,0,150,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(100));

	// bg
	this.instance_5 = new lib.preloader_7_mc();
	this.instance_5.setTransform(0,0,1,1,0,0,0,150,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-25,320,50);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.top_8_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_top_8_1();
	this.instance.setTransform(-25,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmhLBIhww3IGulcIDtAAIGHHIIk5Pdg");
	this.shape.setTransform(-3.5,65.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-56.5,-7,106,144.7);
p.frameBounds = [rect];


(lib.top_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_top_7_1();
	this.instance.setTransform(-25,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AhfLMIpCuuIKtnpIFPABIFHGJIjQQNg");
	this.shape.setTransform(-24.2,67.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-91.6,-3.9,135.7,143.4);
p.frameBounds = [rect];


(lib.top_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_top_6_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmpMSIhPzzIGikzIDdAAIFyGbIkkSOg");
	this.shape.setTransform(-2.7,75.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.8,-3.5,101.7,158.3);
p.frameBounds = [rect];


(lib.top_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_top_5_1();
	this.instance.setTransform(-25.6,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmmLKIhexLIHclKIDTAAIFaGNIkNQKg");
	this.shape.setTransform(-5.9,67.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.6,-4.5,103.5,143.3);
p.frameBounds = [rect];


(lib.top_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_top_4_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArWjFIgRjAIOjlOICSAAIGaGQIjnQEIiBATg");
	this.shape.setTransform(-28.9,66.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-103.4,-6,149,145);
p.frameBounds = [rect];


(lib.top_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_top_2_2();
	this.instance.setTransform(-25.2,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ak6IqIhqrQIEymGIEngCIDwKpIhXG0g");
	this.shape.setTransform(2.5,49.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-6.8,89.7,111.8);
p.frameBounds = [rect];


(lib.title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.title_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(79).to({alpha:0.5},5).to({alpha:1},5).to({alpha:0.5},5).to({alpha:1},5).wait(1));

	// animation
	this.instance_1 = new lib.title_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(49).to({alpha:0.5},5).to({alpha:1},5).to({alpha:0.5},5).to({alpha:1},5).wait(31));

	// graph
	this.instance_2 = new lib.title_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-290,-80,580,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.tiana_top_8_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_top_8();
	this.instance.setTransform(-38,-62.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-38,-81.5,110.1,131.7);
p.frameBounds = [rect];


(lib.tiana_top_7_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_top_7();
	this.instance.setTransform(-12,-54.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,102.3);
p.frameBounds = [rect];


(lib.tiana_top_6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_top_6();
	this.instance.setTransform(-46,-61.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-81.5,120.7,168.7);
p.frameBounds = [rect];


(lib.tiana_top_5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_top_5();
	this.instance.setTransform(-50,-59.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-81.5,121.4,134);
p.frameBounds = [rect];


(lib.tiana_top_4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_top_4();
	this.instance.setTransform(-43,-66.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-81.5,119.3,163);
p.frameBounds = [rect];


(lib.tiana_top_3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_top_3();
	this.instance.setTransform(-11,-54.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,105.8);
p.frameBounds = [rect];


(lib.tiana_top_1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_top_1();
	this.instance.setTransform(-38,-62.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-38,-81.5,110.1,131.7);
p.frameBounds = [rect];


(lib.tiana_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// eyes_mod1 $
	this.instance = new lib.tiana_eyes_all();
	this.instance.setTransform(52.7,152.3,1,1,0,0,0,34.9,14.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 2
	this.instance_1 = new lib.tiana_hair();
	this.instance_1.setTransform(-22.6,56.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// opt_3
	this.instance_2 = new lib.tiana_mask_1();
	this.instance_2.setTransform(6.3,153.8,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// opt_9
	this.instance_3 = new lib.tiana_jacket_1();
	this.instance_3.setTransform(-93.9,201.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// opt_7
	this.instance_4 = new lib.tiana_accessory_1();
	this.instance_4.setTransform(33.6,206.4,0.689,0.689);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// opt_2
	this.instance_5 = new lib.tiana_dress_1();
	this.instance_5.setTransform(-22.1,215);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// opt_4
	this.instance_6 = new lib.tiana_top_1();
	this.instance_6.setTransform(-34.1,204);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// opt_4ff
	this.instance_7 = new lib.tiana_shoes_1();
	this.instance_7.setTransform(-36.6,641.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// opt_5
	this.instance_8 = new lib.tiana_bottom_1();
	this.instance_8.setTransform(-10.8,354.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 3
	this.instance_9 = new lib.tiana_head();
	this.instance_9.setTransform(-2,87.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 2
	this.instance_10 = new lib.tiana_body();
	this.instance_10.setTransform(-51.5,145.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Layer 3
	this.instance_11 = new lib.shadow3();
	this.instance_11.setTransform(-137.8,767.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-137.8,56.5,314,774.2);
p.frameBounds = [rect];


(lib.tiana_jacket_8_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_jacket_8();
	this.instance.setTransform(-46.9,-72.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46.9,-81.5,137,234.7);
p.frameBounds = [rect];


(lib.tiana_jacket_7_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_jacket_7();
	this.instance.setTransform(-10.9,-53.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,106.8);
p.frameBounds = [rect];


(lib.tiana_jacket_6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_jacket_6();
	this.instance.setTransform(-76.9,-63.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-76.9,-81.5,190.6,291.7);
p.frameBounds = [rect];


(lib.tiana_jacket_5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_jacket_5();
	this.instance.setTransform(-50.9,-73.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.9,-81.5,139.1,233.7);
p.frameBounds = [rect];


(lib.tiana_jacket_4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_jacket_4();
	this.instance.setTransform(-19.9,-58.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.9,-81.5,89.1,133.6);
p.frameBounds = [rect];


(lib.tiana_jacket_3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_jacket_3();
	this.instance.setTransform(-50.9,-63.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.9,-81.5,124.3,168.8);
p.frameBounds = [rect];


(lib.tiana_jacket_2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_jacket_2();
	this.instance.setTransform(-10.9,-56.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,108.8);
p.frameBounds = [rect];


(lib.tiana_jacket_1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_jacket_1();
	this.instance.setTransform(-76.9,-63.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-76.9,-81.5,190.6,291.7);
p.frameBounds = [rect];


(lib.tiana_dress_8_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_dress_8();
	this.instance.setTransform(-19.4,-54.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,93.6,247);
p.frameBounds = [rect];


(lib.tiana_dress_7_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_dress_7();
	this.instance.setTransform(-18.4,-53.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,100.9,310.1);
p.frameBounds = [rect];


(lib.tiana_dress_6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_dress_6();
	this.instance.setTransform(-22.8,-65.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-22.8,-81.5,93.2,219.8);
p.frameBounds = [rect];


(lib.tiana_dress_5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_dress_5();
	this.instance.setTransform(-25.4,-55.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25.4,-81.5,98.8,227);
p.frameBounds = [rect];


(lib.tiana_dress_4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_dress_4();
	this.instance.setTransform(-45.4,-63.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45.4,-81.5,122.1,239.4);
p.frameBounds = [rect];


(lib.tiana_dress_3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_dress_3();
	this.instance.setTransform(-19.8,-55.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,92.5,231.2);
p.frameBounds = [rect];


(lib.tiana_dress_2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_dress_2();
	this.instance.setTransform(-49.4,-56.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.4,-81.5,128.5,237.2);
p.frameBounds = [rect];


(lib.tiana_dress_1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.tiana_dress_1();
	this.instance.setTransform(-27.4,-54.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-27.4,-81.5,108,309.1);
p.frameBounds = [rect];


(lib.tiana = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.instance = new lib.tiana_eyes_all();
	this.instance.setTransform(52.7,152.3,1,1,0,0,0,34.9,14.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.instance_1 = new lib.tiana_hair();
	this.instance_1.setTransform(-22.6,56.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// respirator
	this.respirator = new lib.tiana_mask_all();
	this.respirator.setTransform(-14.7,27.6);

	this.timeline.addTween(cjs.Tween.get(this.respirator).wait(1));

	// jacket
	this.jacket = new lib.tiana_jacket_all();
	this.jacket.setTransform(41.3,388.1);

	this.timeline.addTween(cjs.Tween.get(this.jacket).wait(1));

	// accessory
	this.accessory = new lib.tiana_accessory_all();
	this.accessory.setTransform(53.5,264.7,0.956,0.956,0,0,0,28.7,73.7);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// dress
	this.dress = new lib.tiana_dress_all();
	this.dress.setTransform(40.8,410);

	this.timeline.addTween(cjs.Tween.get(this.dress).wait(1));

	// top
	this.top = new lib.tiana_top_all();
	this.top.setTransform(50.3,285,1,1,0,0,0,14,-29.5);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// shoes
	this.shoes = new lib.tiana_shoes_all();
	this.shoes.setTransform(17.3,720.5,1,1,0,0,0,99.8,211.3);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// bottom
	this.bottom = new lib.tiana_bottom_all();
	this.bottom.setTransform(54.2,518.5,1,1,0,0,0,182.5,191.2);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// body
	this.instance_2 = new lib.tiana_head();
	this.instance_2.setTransform(-2,87.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// body
	this.instance_3 = new lib.tiana_body();
	this.instance_3.setTransform(-51.5,145.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// body
	this.instance_4 = new lib.shadow3();
	this.instance_4.setTransform(-137.8,767.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-137.8,56.5,314,774.2);
p.frameBounds = [rect];


(lib.shoes_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.respirator_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.body_pointer_mc();
	this.instance.cache(-57,-57,114,114);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.14,scaleY:1.14,x:10},9).to({scaleX:1,scaleY:1,x:0},15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-54.7,-55.8,111.7,111.7), new cjs.Rectangle(-54.4,-56.7,113.5,113.5), new cjs.Rectangle(-54.2,-57.6,115.2,115.2), new cjs.Rectangle(-54,-58.4,117,117), new cjs.Rectangle(-53.7,-59.3,118.7,118.7), new cjs.Rectangle(-53.5,-60.2,120.5,120.5), new cjs.Rectangle(-53.3,-61.1,122.2,122.2), new cjs.Rectangle(-53,-61.9,124,124), new cjs.Rectangle(-52.8,-62.8,125.7,125.7), new cjs.Rectangle(-52.9,-62.3,124.7,124.7), new cjs.Rectangle(-53.1,-61.8,123.6,123.6), new cjs.Rectangle(-53.3,-61.2,122.6,122.6), new cjs.Rectangle(-53.4,-60.7,121.5,121.5), new cjs.Rectangle(-53.5,-60.2,120.5,120.5), new cjs.Rectangle(-53.7,-59.7,119.4,119.4), new cjs.Rectangle(-53.8,-59.1,118.4,118.4), new cjs.Rectangle(-54,-58.6,117.3,117.3), new cjs.Rectangle(-54.2,-58.1,116.3,116.3), new cjs.Rectangle(-54.3,-57.6,115.2,115.2), new cjs.Rectangle(-54.4,-57,114.2,114.2), new cjs.Rectangle(-54.6,-56.5,113.1,113.1), new cjs.Rectangle(-54.7,-56,112.1,112.1), new cjs.Rectangle(-54.9,-55.5,111,111), new cjs.Rectangle(-55,-55,110,110)];


(lib.mulan_top_3_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_top_3();
	this.instance.setTransform(-17,-58.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,134.3);
p.frameBounds = [rect];


(lib.mulan_top_2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_top_2();
	this.instance.setTransform(-35,-51.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-81.5,104.2,140.6);
p.frameBounds = [rect];


(lib.mulan_top_1_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_top_1();
	this.instance.setTransform(-72,-54.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72,-81.5,144,163);
p.frameBounds = [rect];


(lib.mulan_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// opt_3
	this.instance = new lib.mulan_mask_1();
	this.instance.setTransform(75.1,49.1,1.128,1.128);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hair
	this.instance_1 = new lib.mulan_hair();
	this.instance_1.setTransform(45.5,-26.8,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// opt_9
	this.instance_2 = new lib.mulan_jacket_1();
	this.instance_2.setTransform(-82.3,138.8,1.566,1.566);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// eyes_mod1 $
	this.instance_3 = new lib.mulan_eyes_all();
	this.instance_3.setTransform(110.2,50.7,1.33,1.33,19.7,0,0,26.1,19.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// opt_7
	this.instance_4 = new lib.mulan_accessory_1();
	this.instance_4.setTransform(111.2,138.7,1.049,1.049);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// opt_2
	this.instance_5 = new lib.mulan_dress_1();
	this.instance_5.setTransform(-25.2,143.1,1.496,1.496);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// opt_6
	this.instance_6 = new lib.mulan_shoes_1();
	this.instance_6.setTransform(-16.8,794.1,1.066,1.066);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 3
	this.instance_7 = new lib.mulan_head();
	this.instance_7.setTransform(71.5,-17.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 2
	this.instance_8 = new lib.mulan_body();
	this.instance_8.setTransform(-83.5,53.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Layer 2
	this.instance_9 = new lib.shadow1();
	this.instance_9.setTransform(-131.6,908.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-131.6,-26.8,365.2,1019.3);
p.frameBounds = [rect];


(lib.mulan_jacket_8_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_jacket_8();
	this.instance.setTransform(-69.9,-59.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.9,-81.5,140.5,161.5);
p.frameBounds = [rect];


(lib.mulan_jacket_6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_jacket_6();
	this.instance.setTransform(-74.9,-59.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.9,-81.5,144.7,134.7);
p.frameBounds = [rect];


(lib.mulan_jacket_5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_jacket_5();
	this.instance.setTransform(-75.9,-57.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.9,-81.5,145.1,136.7);
p.frameBounds = [rect];


(lib.mulan_jacket_3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_jacket_3();
	this.instance.setTransform(-69.9,-59.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.9,-81.5,140.5,206);
p.frameBounds = [rect];


(lib.mulan_jacket_2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_jacket_2();
	this.instance.setTransform(-69.9,-60.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.9,-81.5,140.5,147.1);
p.frameBounds = [rect];


(lib.mulan_jacket_1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_jacket_1();
	this.instance.setTransform(-69.9,-59.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.9,-81.5,139.1,146);
p.frameBounds = [rect];


(lib.mulan_dress_8_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_dress_8();
	this.instance.setTransform(-42.4,-58.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-42.4,-81.5,113,302.3);
p.frameBounds = [rect];


(lib.mulan_dress_7_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_dress_7();
	this.instance.setTransform(-69.4,-58.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.4,-81.5,138.6,226.1);
p.frameBounds = [rect];


(lib.mulan_dress_5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_dress_5();
	this.instance.setTransform(-61.4,-53.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-61.4,-81.5,151.1,343.3);
p.frameBounds = [rect];


(lib.mulan_dress_4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_dress_4();
	this.instance.setTransform(-41.6,-57.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-41.6,-81.5,110.8,319.5);
p.frameBounds = [rect];


(lib.mulan_dress_3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_dress_3();
	this.instance.setTransform(-37.4,-63.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.4,-81.5,106.6,237.3);
p.frameBounds = [rect];


(lib.mulan_dress_2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_dress_2();
	this.instance.setTransform(-39.4,-65.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-39.4,-81.5,108.6,207.8);
p.frameBounds = [rect];


(lib.mulan_dress_1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.mulan_dress_1();
	this.instance.setTransform(-44.4,-55.7,0.706,0.706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.4,-81.5,118.6,310.2);
p.frameBounds = [rect];


(lib.mulan = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// respirator
	this.respirator = new lib.mulan_mask_all();
	this.respirator.setTransform(125.8,92.4,1.566,1.566,0,0,0,79.9,14.7);

	this.timeline.addTween(cjs.Tween.get(this.respirator).wait(1));

	// body
	this.instance = new lib.mulan_hair();
	this.instance.setTransform(45.5,-26.8,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// jacket
	this.jacket = new lib.mulan_jacket_all();
	this.jacket.setTransform(85.5,273.1,1.566,1.566,0,0,0,40.3,263.8);

	this.timeline.addTween(cjs.Tween.get(this.jacket).wait(1));

	// body
	this.instance_1 = new lib.mulan_eyes_all();
	this.instance_1.setTransform(110.2,50.7,1.33,1.33,19.7,0,0,26.1,19.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// accessory
	this.accessory = new lib.mulan_accessory_all();
	this.accessory.setTransform(141.5,163.2,1.457,1.457,0,0,0,39.8,37.8);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// dress
	this.dress = new lib.mulan_dress_all();
	this.dress.setTransform(99.8,424.9,1.496,1.496,0,0,0,133.7,138.3);

	this.timeline.addTween(cjs.Tween.get(this.dress).wait(1));

	// top
	this.top = new lib.mulan_top_all();
	this.top.setTransform(72.6,289.9,1.496,1.496,0,0,0,14.7,115.7);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// bottom
	this.bottom = new lib.mulan_bottom_all();
	this.bottom.setTransform(91.5,414.9,1.483,1.483,0,0,0,21.6,88.4);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// shoes
	this.shoes = new lib.mulan_shoes_all();
	this.shoes.setTransform(67.2,871.3,1.48,1.48,0,0,0,76.3,83.8);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// body
	this.instance_2 = new lib.mulan_head();
	this.instance_2.setTransform(71.5,-17.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// body
	this.instance_3 = new lib.mulan_body();
	this.instance_3.setTransform(-83.5,53.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// body
	this.instance_4 = new lib.shadow1();
	this.instance_4.setTransform(-131.6,908.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-131.6,-26.8,365.2,1019.3);
p.frameBounds = [rect];


(lib.jacket_8_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_jacket_8_1();
	this.instance.setTransform(-25,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArChoIEYsSIGSlWIJVCnMACGAivI1OBLg");
	this.shape.setTransform(-2.4,116.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73.2,-6.6,141.6,246.8);
p.frameBounds = [rect];


(lib.jacket_8_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_jacket_8_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmmNHIkHzDIMYnVICOABIG1GaIi8UIg");
	this.shape.setTransform(-19.1,81.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95.2,-3.9,144.7,170.1);
p.frameBounds = [rect];


(lib.jacket_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_jacket_7_1();
	this.instance.setTransform(-25.2,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnkibIF7mwIEAgEIFPHZIjRK9IpMAJg");
	this.shape.setTransform(-0.3,57.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.9,-1.7,97.2,118.5);
p.frameBounds = [rect];


(lib.jacket_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_jacket_7_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApPQoIiA9lIMUnvIDoAAIFpGLIA6e3IoMEXg");
	this.shape.setTransform(-24.1,129.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100.2,-3,148.3,265.2);
p.frameBounds = [rect];


(lib.jacket_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_jacket_6_1();
	this.instance.setTransform(-24.9,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AvCGNIHM3iIHLlrIEBABIGhD8IFNWhIi7NZI3TGKg");
	this.shape.setTransform(-6.9,143.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-103.3,-3.4,192.8,295);
p.frameBounds = [rect];


(lib.jacket_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_jacket_6_1();
	this.instance.setTransform(-25.4,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AjeKnIn7ueIO8nnIH3H0IjsPJg");
	this.shape.setTransform(-21.4,64.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100.3,-8.6,152,147.1);
p.frameBounds = [rect];


(lib.jacket_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_jacket_5_1();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AphSkIhuyxID7ssIG1l5IE0AAIE5DuICCedIk4Dag");
	this.shape.setTransform(-7.2,116.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-79.2,-4,144.1,240.8);
p.frameBounds = [rect];


(lib.jacket_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_jacket_5_1();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AiXLDIpAt4INiocIC2AAIGXHLIimPYg");
	this.shape.setTransform(-26,66.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-101,-5.7,147.9,144.5);
p.frameBounds = [rect];


(lib.jacket_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_jacket_4_1();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmxK6Ig6wRIGTlrIBzAAIHRHhIiEOkg");
	this.shape.setTransform(0.6,64.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.6,-6,98.6,141.6);
p.frameBounds = [rect];


(lib.jacket_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_jacket_4_1();
	this.instance.setTransform(-25.4,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXQzIh09qILDnTIFGAAIFmF4IAofPIoxDOg");
	this.shape.setTransform(-24.1,126.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-101.3,-3,148.9,258.3);
p.frameBounds = [rect];


(lib.jacket_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_jacket_3_1();
	this.instance.setTransform(-25.2,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap8EeIEjtEIHdk9IH5EBIhIPhIxKHlg");
	this.shape.setTransform(-13.7,84.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-77.4,-2.6,127.5,173.7);
p.frameBounds = [rect];


(lib.jacket_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_jacket_3_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArCqqIJRlnIHLAAIFpF9IhDajIy/ADg");
	this.shape.setTransform(-23.5,102.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95.2,-1.5,142.5,208.5);
p.frameBounds = [rect];


(lib.jacket_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_jacket_2_1();
	this.instance.setTransform(-25.2,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlhJDIhzrJIGSm8IC5ABIFeHEIhwLAg");
	this.shape.setTransform(-1.4,55.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.3,-2.4,94,115.9);
p.frameBounds = [rect];


(lib.jacket_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_jacket_2_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkfL4Im8x9IOzmMIIEHNIjzRWg");
	this.shape.setTransform(-23.4,71.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-96.6,-7.4,146.5,157.4);
p.frameBounds = [rect];


(lib.jacket_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_jacket_1_1();
	this.instance.setTransform(-25.4,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Au6FvIHP3fIHCliIDtABIGPDzIFoW3IjUNoI3GGSg");
	this.shape.setTransform(-7,144.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-102.5,-4.9,191.1,298.3);
p.frameBounds = [rect];


(lib.jacket_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_jacket_1_1();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkXLVInCxSINElyID7gDIF0GPIjnRWg");
	this.shape.setTransform(-25.7,71.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-98.7,-4.4,146.2,151);
p.frameBounds = [rect];


(lib.jacket_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.elsa_top_8_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_top_8();
	this.instance.setTransform(-8.6,-57.3,0.815,0.815);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,123.7);
p.frameBounds = [rect];


(lib.elsa_top_7_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_top_7();
	this.instance.setTransform(-31.6,-59.3,0.815,0.815);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-31.6,-81.5,130.5,176.3);
p.frameBounds = [rect];


(lib.elsa_top_6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_top_6();
	this.instance.setTransform(-27.6,-57.3,0.815,0.815);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-27.6,-81.5,101.1,143.3);
p.frameBounds = [rect];


(lib.elsa_top_5_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_top_5();
	this.instance.setTransform(-26.6,-58.3,0.815,0.815);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-26.6,-81.5,113.4,144.7);
p.frameBounds = [rect];


(lib.elsa_top_4_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_top_4();
	this.instance.setTransform(-26.6,-55.3,0.815,0.815);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-26.6,-81.5,103.6,171.4);
p.frameBounds = [rect];


(lib.elsa_top_3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_top_3();
	this.instance.setTransform(-28.6,-58.3,0.815,0.815);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-28.6,-81.5,101.9,136.6);
p.frameBounds = [rect];


(lib.elsa_top_2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_top_2();
	this.instance.setTransform(-33.6,-57.3,0.815,0.815);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-33.6,-81.5,119.1,158);
p.frameBounds = [rect];


(lib.elsa_top_1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_top_1();
	this.instance.setTransform(-28.6,-58.3,0.815,0.815);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-28.6,-81.5,101.9,143.9);
p.frameBounds = [rect];


(lib.elsa_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// opt_3
	this.instance = new lib.elsa_mask_1();
	this.instance.setTransform(-49.2,218,0.737,0.737);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 2
	this.instance_1 = new lib.elsa_hair();
	this.instance_1.setTransform(-61.1,131.6,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// opt_1
	this.instance_2 = new lib.elsa_jacket_1();
	this.instance_2.setTransform(-107.1,287.7,1.279,1.279);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// eyes_mod3 $
	this.instance_3 = new lib.elsa_eyes_all();
	this.instance_3.setTransform(-22,232.9,0.926,0.926,0,0,0,22.6,11.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// opt_7
	this.instance_4 = new lib.elsa_accessory_1();
	this.instance_4.setTransform(63.6,511,0.954,0.954);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// opt_4
	this.instance_5 = new lib.elsa_top_1();
	this.instance_5.setTransform(-90.4,292.9,1.325,1.325);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// opt_5
	this.instance_6 = new lib.elsa_bottom_1();
	this.instance_6.setTransform(-97,463.1,1.325,1.325);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// opt_4ff
	this.instance_7 = new lib.elsa_shoes_1();
	this.instance_7.setTransform(-105.7,855.2,0.954,0.954);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 3
	this.instance_8 = new lib.elsa_head();
	this.instance_8.setTransform(-56,152);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 2
	this.instance_9 = new lib.elsa_body();
	this.instance_9.setTransform(-110.5,237.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Layer 3
	this.instance_10 = new lib.shadow2();
	this.instance_10.setTransform(-132,899.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132,131.6,378.9,846);
p.frameBounds = [rect];


(lib.elsa_jacket_8_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_jacket_8();
	this.instance.setTransform(-15.6,-58.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,139.2);
p.frameBounds = [rect];


(lib.elsa_jacket_7_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_jacket_7();
	this.instance.setTransform(-34.6,-58.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-34.6,-81.5,125.7,176.8);
p.frameBounds = [rect];


(lib.elsa_jacket_6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_jacket_6();
	this.instance.setTransform(-37.6,-58.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.6,-81.5,132.5,175.3);
p.frameBounds = [rect];


(lib.elsa_jacket_5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_jacket_5();
	this.instance.setTransform(-44.6,-60.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.6,-81.5,142.2,285.4);
p.frameBounds = [rect];


(lib.elsa_jacket_4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_jacket_4();
	this.instance.setTransform(-39.6,-64.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-39.6,-81.5,143.8,229.5);
p.frameBounds = [rect];


(lib.elsa_jacket_3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_jacket_3();
	this.instance.setTransform(-12.8,-56.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,197.6);
p.frameBounds = [rect];


(lib.elsa_jacket_2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_jacket_2();
	this.instance.setTransform(-44.6,-61.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.6,-81.5,142.2,284.4);
p.frameBounds = [rect];


(lib.elsa_jacket_1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_jacket_1();
	this.instance.setTransform(-34.6,-58.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-34.6,-81.5,125.7,176.8);
p.frameBounds = [rect];


(lib.elsa_dress_8_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_dress_8();
	this.instance.setTransform(-29.1,-55,0.605,0.605);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-29.1,-81.5,124.6,296.2);
p.frameBounds = [rect];


(lib.elsa_dress_7_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_dress_7();
	this.instance.setTransform(-28.7,-58.5,0.807,0.807);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-28.7,-81.5,131.5,208.6);
p.frameBounds = [rect];


(lib.elsa_dress_6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_dress_6();
	this.instance.setTransform(-27.7,-54.5,0.807,0.807);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-27.7,-81.5,125.1,298.9);
p.frameBounds = [rect];


(lib.elsa_dress_5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_dress_5();
	this.instance.setTransform(-32.7,-59.5,0.807,0.807);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-32.7,-81.5,111.4,251.9);
p.frameBounds = [rect];


(lib.elsa_dress_4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_dress_4();
	this.instance.setTransform(-45.7,-56.5,0.807,0.807);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45.7,-81.5,117,362.2);
p.frameBounds = [rect];


(lib.elsa_dress_3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_dress_3();
	this.instance.setTransform(-27.7,-55.5,0.807,0.807);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-27.7,-81.5,126.7,261.6);
p.frameBounds = [rect];


(lib.elsa_dress_2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_dress_2();
	this.instance.setTransform(-32.7,-55.5,0.807,0.807);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-32.7,-81.5,108.9,340.7);
p.frameBounds = [rect];


(lib.elsa_dress_1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.elsa_dress_1();
	this.instance.setTransform(-25.7,-55.5,0.807,0.807);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25.7,-81.5,104.9,247.9);
p.frameBounds = [rect];


(lib.elsa = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// respirator
	this.respirator = new lib.elsa_mask_all();
	this.respirator.setTransform(-3,254,1.024,1.024,0,0,0,7.6,216.9);

	this.timeline.addTween(cjs.Tween.get(this.respirator).wait(1));

	// body
	this.instance = new lib.elsa_hair();
	this.instance.setTransform(-61.1,131.6,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// jacket
	this.jacket = new lib.elsa_jacket_all();
	this.jacket.setTransform(-4.7,413.5,1.279,1.279,0,0,0,41.9,202.3);

	this.timeline.addTween(cjs.Tween.get(this.jacket).wait(1));

	// body
	this.instance_1 = new lib.elsa_eyes_all();
	this.instance_1.setTransform(-22,232.9,0.926,0.926,0,0,0,22.6,11.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// accessory
	this.accessory = new lib.elsa_accessory_all();
	this.accessory.setTransform(152.7,633.4,1.325,1.325,0,0,0,198.5,294.5);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// dress
	this.dress = new lib.elsa_dress_all();
	this.dress.setTransform(-9.8,473.6,1.325,1.325,0,0,0,77.9,187.7);

	this.timeline.addTween(cjs.Tween.get(this.dress).wait(1));

	// top
	this.top = new lib.elsa_top_all();
	this.top.setTransform(-12.8,393.7,1.325,1.325,0,0,0,61.3,115.8);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// bottom
	this.bottom = new lib.elsa_bottom_all();
	this.bottom.setTransform(-17.2,655.3,1.325,1.325,0,0,0,54.1,149.6);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// shoes
	this.shoes = new lib.elsa_shoes_all();
	this.shoes.setTransform(-35.2,905.9,1.325,1.325,0,0,0,34.8,110.9);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// body
	this.instance_2 = new lib.elsa_head();
	this.instance_2.setTransform(-56,152);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// body
	this.instance_3 = new lib.elsa_body();
	this.instance_3.setTransform(-110.5,237.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// body
	this.instance_4 = new lib.shadow2();
	this.instance_4.setTransform(-132,899.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132,131.6,378.9,846);
p.frameBounds = [rect];


(lib.dress_8_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_dress_8_1();
	this.instance.setTransform(-24.9,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmnTUIhW/qIGBnHIDaAAIGgHvIAAfMg");
	this.shape.setTransform(-0.1,117.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-51.1,-6.7,102.1,253.8);
p.frameBounds = [rect];


(lib.dress_8_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_dress_8_1();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnkoKIGGncIDnAAIFcHDIhQYIIscACg");
	this.shape.setTransform(-1.7,95.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.2,-4.5,124.6,300.7);
p.frameBounds = [rect];


(lib.dress_8_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_dress_8_1();
	this.instance.setTransform(-26,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnbqeIF2l3IEIgBIFmFqIjNa7ItFAIg");
	this.shape.setTransform(-4.2,102);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68.4,-2.7,116.5,305.1);
p.frameBounds = [rect];


(lib.dress_7_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_dress_7();
	this.instance.setTransform(-24.7,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlQTWMgBAghoIEplOIC0gBIFEIhIgReig");
	this.shape.setTransform(2.7,120.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.5,-4.7,94,250.2);
p.frameBounds = [rect];


(lib.dress_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_dress_7_1();
	this.instance.setTransform(-25.6,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnWsyIF5nQIDNAAIFnHlMAAAAgKItpAWg");
	this.shape.setTransform(-1.7,121.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.8,-6.5,104.3,316.7);
p.frameBounds = [rect];


(lib.dress_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_dress_7_1();
	this.instance.setTransform(-25,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoeQ9IiBqVIBFw8IFhm+IEbgBIGCGMID8QMIkqMPg");
	this.shape.setTransform(11.6,104.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.6,-6.2,134.5,221.7);
p.frameBounds = [rect];


(lib.dress_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_dress_7_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ak8SOImE70IMMowIECAAIFzHxIitc8g");
	this.shape.setTransform(-20.7,113.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-94.8,-4,144.7,235.1);
p.frameBounds = [rect];


(lib.dress_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_dress_6_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnsrdIGXmqIDjgBIFfHXIgmcyIuXAHg");
	this.shape.setTransform(-2.1,109.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-51.3,-6.3,98.6,232.2);
p.frameBounds = [rect];


(lib.dress_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_dress_6_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnwouIGqnxIDGABIFTHZIAeZaIuVALg");
	this.shape.setTransform(-1.1,100.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53,-5.4,125.1,304.3);
p.frameBounds = [rect];


(lib.dress_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_dress_6_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnNOiIBd3TIGRmIICqAAIEDGfIiAXUg");
	this.shape.setTransform(-11.6,90.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.8,-4.5,109.6,203.7);
p.frameBounds = [rect];


(lib.dress_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_dress_5_1();
	this.instance.setTransform(-25.4,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoDOaIAx6fIGCnFID3gBIE6HXIAjZhIndFfg");
	this.shape.setTransform(-2.4,118.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.1,-4.2,103.4,245.6);
p.frameBounds = [rect];


(lib.dress_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_dress_5_1();
	this.instance.setTransform(-25.4,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AolUMMABGgh5IFkmeIE1AAIE0G6MAA4Ahdg");
	this.shape.setTransform(-3.2,125.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.3,-4,111.5,258.5);
p.frameBounds = [rect];


(lib.dress_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_dress_5_1();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Am1TwIj/+VIKzpIIDygCIHEH3Ij9fog");
	this.shape.setTransform(-13.2,120);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86.5,-6.5,151.1,349.8);
p.frameBounds = [rect];


(lib.dress_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_dress_4_1();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AplgzIFEy6IKyAAIDVEEMgBIAhvIswBog");
	this.shape.setTransform(-7.2,120.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70.5,-5.5,124.8,252.5);
p.frameBounds = [rect];


(lib.dress_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_dress_4_1();
	this.instance.setTransform(-25.2,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnnpRIGSnhIDEACIF5HjIhUZ1ItNALg");
	this.shape.setTransform(-1.4,102.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71,-5.3,118.5,367.5);
p.frameBounds = [rect];


(lib.dress_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_dress_4_1();
	this.instance.setTransform(-25.2,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoCPAIAi4zIGSniIDfgBIFyHIIh3blg");
	this.shape.setTransform(-4.6,106.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.9,-4.3,113.9,323.8);
p.frameBounds = [rect];


(lib.dress_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_dress_3_1();
	this.instance.setTransform(-25.9,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmrNmIg64bIGPoIIDzgCIE9GmIAMdXIsdCCg");
	this.shape.setTransform(-3.4,115.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-52.1,-5.9,98.9,243.3);
p.frameBounds = [rect];


(lib.dress_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_dress_3_1();
	this.instance.setTransform(-25.5,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqOGxIAx1IIGFnEIDigBIGxG0IDUTtIk5QQItWAIg");
	this.shape.setTransform(10.2,132.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.3,-4.7,131,274.7);
p.frameBounds = [rect];


(lib.dress_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_dress_3_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmlsGIFrnAIDcACIF1HtIigdKIuNBTg");
	this.shape.setTransform(-5.3,117.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62.8,-4.7,111.1,244.6);
p.frameBounds = [rect];


(lib.dress_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_dress_2_1();
	this.instance.setTransform(-25.8,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqNA/ID8tfIGHmsIC6gCIF0EzIBqf8Iw0Bug");
	this.shape.setTransform(-10.5,118.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-76,-4.6,131,246.3);
p.frameBounds = [rect];


(lib.dress_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_dress_2_1();
	this.instance.setTransform(-25.2,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnUqiIGYm7ICkABIFtHIIgEbqIt+AIg");
	this.shape.setTransform(-1,107.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.9,-4.4,108.9,345);
p.frameBounds = [rect];


(lib.dress_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_dress_2_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AovQQICy5MIFlnVIDngCIFhHkIjVZDg");
	this.shape.setTransform(-10.4,100.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.5,-4,112.1,211.8);
p.frameBounds = [rect];


(lib.dress_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_dress_1_1();
	this.instance.setTransform(-25.5,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnVujIFtnGIDIgCIF+H2MgAZAisIuiA1g");
	this.shape.setTransform(-0.6,131.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53,-7,108,316.1);
p.frameBounds = [rect];


(lib.dress_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_dress_1_1();
	this.instance.setTransform(-25.7,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("An+POIgZ84IGUmjIELgDIFgGuIAwY9IoiI2g");
	this.shape.setTransform(0.2,124);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.4,-5.7,107.3,259.5);
p.frameBounds = [rect];


(lib.dress_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_dress_1_1();
	this.instance.setTransform(-25.8,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApaWTIgJvZIDi47IExmyIFngEIEeHIMAAvAlpIm0E4IlTAGg");
	this.shape.setTransform(-10.5,156);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.7,-3.2,122.5,318.5);
p.frameBounds = [rect];


(lib.dress_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.check_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.check_0_mc();
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.56,scaleY:0.56},0).to({scaleX:1.11,scaleY:1.11,alpha:1},5).to({scaleX:1,scaleY:1},3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-33.3,-33.3,66.7,66.7), new cjs.Rectangle(-39.9,-39.9,80,80), new cjs.Rectangle(-46.6,-46.6,93.4,93.4), new cjs.Rectangle(-53.3,-53.3,106.7,106.7), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-66.6,-66.6,133.3,133.3), new cjs.Rectangle(-64.4,-64.4,128.9,128.9), new cjs.Rectangle(-62.2,-62.2,124.5,124.5), new cjs.Rectangle(-60,-60,120,120)];


(lib.bottom_8_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_bottom_8();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmeUSMAAEgjYIEClmIFEAAIDzHYIhJejIo6Deg");
	this.shape.setTransform(3.1,128);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.9,-4.5,89.6,265.1);
p.frameBounds = [rect];


(lib.bottom_8_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_bottom_8_1();
	this.instance.setTransform(-24.9,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlSTsIia+WICYpGIJTgDIDuJpIj9d+g");
	this.shape.setTransform(1,122);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.3,-4.8,98.7,253.7);
p.frameBounds = [rect];


(lib.bottom_8_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_bottom_8_1();
	this.instance.setTransform(-25.4,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnfIkICFxLIJEAAID2JdIgLHyg");
	this.shape.setTransform(1.1,51.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46.9,-4,96.2,110.5);
p.frameBounds = [rect];


(lib.bottom_8_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_bottom_8_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ak3S9Iih/XID2mhIHZgBIDhXRIjuOog");
	this.shape.setTransform(0.9,117.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46.3,-3.8,94.6,242.8);
p.frameBounds = [rect];


(lib.bottom_7_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_bottom_7();
	this.instance.setTransform(-24.6,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Am5HHIADpMIEjl6IEygDIEbIdIg2Hog");
	this.shape.setTransform(3.8,45.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.4,-6,92.5,103.1);
p.frameBounds = [rect];


(lib.bottom_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_bottom_7_1();
	this.instance.setTransform(-24.9,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoCAoID4ppIJdAFICwJ4IgsG3It9BPg");
	this.shape.setTransform(-1.6,51);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.1,-6.9,103,115.8);
p.frameBounds = [rect];


(lib.bottom_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_bottom_7_1();
	this.instance.setTransform(-24.9,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoJTKMAELgm0IIEACIEEJWIjId9g");
	this.shape.setTransform(-4.3,122.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-56.5,-3,104.5,251.9);
p.frameBounds = [rect];


(lib.bottom_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_bottom_7_1();
	this.instance.setTransform(-25.6,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkbTMIi9/xID2mrIHnAAIDUYBIlbOgg");
	this.shape.setTransform(-0.2,119.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.5,-4,94.7,246.7);
p.frameBounds = [rect];


(lib.bottom_6_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_bottom_6();
	this.instance.setTransform(-25.2,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmjUWMAAAgjPIEcldIE1AAID2HjIg7dsIoLDeg");
	this.shape.setTransform(3.6,124.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-5.5,90.7,260.7);
p.frameBounds = [rect];


(lib.bottom_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_bottom_6_1();
	this.instance.setTransform(-25,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnrqMICwp3IJRgGIDWI9IklfOIofAHg");
	this.shape.setTransform(-0.1,125.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.3,-3.2,98.4,258);
p.frameBounds = [rect];


(lib.bottom_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_bottom_6_1();
	this.instance.setTransform(-25.5,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoSTqMAD4gn4IIqACIEDImIi2f1g");
	this.shape.setTransform(-6,127);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.2,-2.5,106.4,259.1);
p.frameBounds = [rect];


(lib.bottom_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_bottom_6_1();
	this.instance.setTransform(-25.6,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlUTVIiJ/sID+nhIHrADIDSXxIgyEVImiLog");
	this.shape.setTransform(-0.3,121.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.2,-5.9,95.8,254.7);
p.frameBounds = [rect];


(lib.bottom_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_bottom_5();
	this.instance.setTransform(-25.2,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmPSVIgE/uIE4k6ICbgBIFUFrIgucgImfCeg");
	this.shape.setTransform(3.4,113.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-3.7,89,234.7);
p.frameBounds = [rect];


(lib.bottom_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_bottom_5_1();
	this.instance.setTransform(-24.5,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AjYTRIkV6VIC2sqII2gJIDvHzIjxf8g");
	this.shape.setTransform(-1.5,122.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.9,-4.6,99,254.4);
p.frameBounds = [rect];


(lib.bottom_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_bottom_5_1();
	this.instance.setTransform(-25.7,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao5R3MAEngkrIJSgDID6KRIiFbeg");
	this.shape.setTransform(-6,117.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63,-3.3,114.2,241.6);
p.frameBounds = [rect];


(lib.bottom_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_bottom_5_1();
	this.instance.setTransform(-25.6,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkQTSIjU+3IEMn0IHyACIDLYXIloObg");
	this.shape.setTransform(-1.8,120.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.3,-3.4,97.2,248.6);
p.frameBounds = [rect];


(lib.bottom_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_bottom_4();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmhTuMAAdgjPIERlcIEMAAIEJIZIhGeWIpZDMg");
	this.shape.setTransform(1.7,129.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.9,-5,89,268.6);
p.frameBounds = [rect];


(lib.bottom_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_bottom_4_1();
	this.instance.setTransform(-24.9,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlyTgIhh9eICnpjIImAHIDaJqIjKdSg");
	this.shape.setTransform(-0.1,121.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46.9,-3.4,93.8,250.2);
p.frameBounds = [rect];


(lib.bottom_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_bottom_4_1();
	this.instance.setTransform(-24.8,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("An9TgMACxgiYIEglAIDPABIFaJxIi0d/g");
	this.shape.setTransform(-4.2,122);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.7,-5.4,102.5,254.7);
p.frameBounds = [rect];


(lib.bottom_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_bottom_4_1();
	this.instance.setTransform(-25.6,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnqsGIExnaIHAgCIDkX5IkWO5InKATg");
	this.shape.setTransform(0.9,118.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.2,-6.8,98.3,250.3);
p.frameBounds = [rect];


(lib.bottom_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_bottom_3();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmHShIgc/RIE1l2IECAAIEQHrIglanImbC7g");
	this.shape.setTransform(2.2,113.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.9,-5.5,89.2,238.3);
p.frameBounds = [rect];


(lib.bottom_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_bottom_3_1();
	this.instance.setTransform(-24.9,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlxPtIhz6HIC1qBIJxgCICiKCIjOeXIknAig");
	this.shape.setTransform(-0.2,123.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.7,-7.3,97,262.2);
p.frameBounds = [rect];


(lib.bottom_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_bottom_3_1();
	this.instance.setTransform(-24.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnjIwIB6xzIINgFIEnIhIAZJwg");
	this.shape.setTransform(-0.3,54.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.7,-4.3,96.9,117.2);
p.frameBounds = [rect];


(lib.bottom_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_bottom_3_1();
	this.instance.setTransform(-24.8,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao8QnIBO65ID3noIH4gHIE8drIjgGYg");
	this.shape.setTransform(8.9,108);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.5,-7.4,114.8,230.8);
p.frameBounds = [rect];


(lib.bottom_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_bottom_2();
	this.instance.setTransform(-25.7,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnCiIIEZlqIFYgBIEUH6IhPHnIscAGg");
	this.shape.setTransform(4,47.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45.5,-2.8,94.7,100.2);
p.frameBounds = [rect];


(lib.bottom_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_bottom_2_1();
	this.instance.setTransform(-25,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("An2A1ICmpSII9gCIEKJFIgkGgIuOBag");
	this.shape.setTransform(0.9,49.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.4,-5.3,100.7,108.9);
p.frameBounds = [rect];


(lib.bottom_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_bottom_2_1();
	this.instance.setTransform(-25,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoZTEMAEfgmlIIMADIEIJuIicdTg");
	this.shape.setTransform(-5.9,120.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.7,-4.4,107.8,250.2);
p.frameBounds = [rect];


(lib.bottom_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_bottom_2_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Am5FxIgLl2ID9nZIHegCICuL9IkYDEg");
	this.shape.setTransform(-2.4,43.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.7,-4.3,91.6,96.3);
p.frameBounds = [rect];


(lib.bottom_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_bottom_1();
	this.instance.setTransform(-25.2,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmNTTMAAcgiZIEwlEIDWgBID5GZIghemIotDYg");
	this.shape.setTransform(-1,125.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-3.3,89,258.5);
p.frameBounds = [rect];


(lib.bottom_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_bottom_1_1();
	this.instance.setTransform(-25,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ak9T3IiU9JICPqmII7AAIDZHzIkJf+g");
	this.shape.setTransform(-0.3,121.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47,-5.5,93.4,254.8);
p.frameBounds = [rect];


(lib.bottom_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_bottom_1_1();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoBS8MADYgiZIEbkTIDQACIFAGcMgDAAhDg");
	this.shape.setTransform(-8.3,122.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.8,-3.8,103.8,253.4);
p.frameBounds = [rect];


(lib.bottom_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_bottom_1_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Am4BaIENpCIHUAAICQL3IhVDYIrwACg");
	this.shape.setTransform(-4.4,44.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.5,-4.5,92.4,98);
p.frameBounds = [rect];


(lib.bottom_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.ariel_top_8_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_top_8();
	this.instance.setTransform(-27.8,-59.9,0.963,0.963);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-27.8,-81.5,107.8,118.8);
p.frameBounds = [rect];


(lib.ariel_top_7_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_top_7();
	this.instance.setTransform(-27.8,-58.9,0.963,0.963);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-27.8,-81.5,147.3,170.9);
p.frameBounds = [rect];


(lib.ariel_top_6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_top_6();
	this.instance.setTransform(-28.8,-65.9,0.963,0.963);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-28.8,-81.5,102.1,147.5);
p.frameBounds = [rect];


(lib.ariel_top_5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_top_5();
	this.instance.setTransform(-27.8,-58.9,0.963,0.963);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-27.8,-81.5,97,156.4);
p.frameBounds = [rect];


(lib.ariel_top_4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_top_4();
	this.instance.setTransform(-22.3,-63.5,0.897,0.897);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-22.3,-81.5,137.2,158.7);
p.frameBounds = [rect];


(lib.ariel_top_3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_top_3();
	this.instance.setTransform(-25.1,-55.4,0.894,0.894);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25.1,-81.5,142.1,162.8);
p.frameBounds = [rect];


(lib.ariel_top_2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_top_2();
	this.instance.setTransform(-24.7,-59.7,0.882,0.882);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.7,-81.5,98.8,146.1);
p.frameBounds = [rect];


(lib.ariel_top_1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_top_1();
	this.instance.setTransform(-27.8,-58.9,0.963,0.963);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-27.8,-81.5,97,119.8);
p.frameBounds = [rect];


(lib.ariel_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// opt_9
	this.instance = new lib.ariel_jacket_1();
	this.instance.setTransform(-43,254,1.328,1.328);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// opt_3
	this.instance_1 = new lib.ariel_mask_1();
	this.instance_1.setTransform(-23.7,185,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// eyes_mod3 $
	this.instance_2 = new lib.ariel_eyes_all();
	this.instance_2.setTransform(-2,195.9,1,1,0,0,0,18.4,13.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// opt_7
	this.instance_3 = new lib.ariel_accessory_1();
	this.instance_3.setTransform(5.3,256.8,0.954,0.954);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// opt_2
	this.instance_4 = new lib.ariel_dress_1();
	this.instance_4.setTransform(-39.4,260.2,1.325,1.325);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// opt_4
	this.instance_5 = new lib.ariel_top_1();
	this.instance_5.setTransform(-39.8,259.7,1.325,1.325);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// opt_6
	this.instance_6 = new lib.ariel_shoes_1();
	this.instance_6.setTransform(-92.3,770.7,0.954,0.954);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 4
	this.instance_7 = new lib.ariel_body();
	this.instance_7.setTransform(-98.5,208.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 3
	this.instance_8 = new lib.ariel_hair();
	this.instance_8.setTransform(-58,110);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 2
	this.instance_9 = new lib.ariel_head();
	this.instance_9.setTransform(-39,118);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Layer 3
	this.instance_10 = new lib.shadow4();
	this.instance_10.setTransform(-108.5,832.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-108.5,110,309,827.3);
p.frameBounds = [rect];


(lib.ariel = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// jacket
	this.jacket = new lib.ariel_jacket_all();
	this.jacket.setTransform(62.6,374.5,1.328,1.328,0,0,0,92.3,196.5);

	this.timeline.addTween(cjs.Tween.get(this.jacket).wait(1));

	// respirator
	this.respirator = new lib.ariel_mask_all();
	this.respirator.setTransform(11.7,218.4,1,1,0,0,0,-165.2,106.6);

	this.timeline.addTween(cjs.Tween.get(this.respirator).wait(1));

	// body
	this.instance = new lib.ariel_eyes_all();
	this.instance.setTransform(-2,195.9,1,1,0,0,0,18.4,13.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// accessory
	this.accessory = new lib.ariel_accessory_all();
	this.accessory.setTransform(30.1,280.1,1.325,1.325,0,0,0,80,19.7);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// dress
	this.dress = new lib.ariel_dress_all();
	this.dress.setTransform(22.2,420.6,1.325,1.325,0,0,0,103.8,145);

	this.timeline.addTween(cjs.Tween.get(this.dress).wait(1));

	// top
	this.top = new lib.ariel_top_all();
	this.top.setTransform(14.8,324.9,1.325,1.325,0,0,0,64,59.2);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// shoes
	this.shoes = new lib.ariel_shoes_all();
	this.shoes.setTransform(3.5,839.4,1.325,1.325,0,0,0,78.6,91.2);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// bottom
	this.bottom = new lib.ariel_bottom_all();
	this.bottom.setTransform(25,596.9,1.325,1.325,0,0,0,91,136.8);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// body
	this.instance_1 = new lib.ariel_body();
	this.instance_1.setTransform(-98.5,208.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// body
	this.instance_2 = new lib.ariel_hair();
	this.instance_2.setTransform(-58,110);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// body
	this.instance_3 = new lib.ariel_head();
	this.instance_3.setTransform(-39,118);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// body
	this.instance_4 = new lib.shadow4();
	this.instance_4.setTransform(-108.5,832.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-108.5,110,309,827.3);
p.frameBounds = [rect];


(lib.arie_jacket_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_jacket_8();
	this.instance.setTransform(-23.8,-61,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-23.8,-81.5,140,175.6);
p.frameBounds = [rect];


(lib.arie_jacket_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_jacket_7();
	this.instance.setTransform(-33.8,-56,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-33.8,-81.5,143.3,198.3);
p.frameBounds = [rect];


(lib.arie_jacket_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_jacket_6();
	this.instance.setTransform(-50.8,-61,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.8,-81.5,160.1,290.3);
p.frameBounds = [rect];


(lib.arie_jacket_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_jacket_5();
	this.instance.setTransform(-25.8,-61,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25.8,-81.5,138.3,163.8);
p.frameBounds = [rect];


(lib.arie_jacket_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_jacket_4();
	this.instance.setTransform(-32.8,-59,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-32.8,-81.5,143.3,195.3);
p.frameBounds = [rect];


(lib.arie_jacket_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_jacket_3();
	this.instance.setTransform(-25.8,-63,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25.8,-81.5,138.3,165.2);
p.frameBounds = [rect];


(lib.arie_jacket_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_jacket_2();
	this.instance.setTransform(-49.8,-62,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.8,-81.5,160.1,289.3);
p.frameBounds = [rect];


(lib.arie_jacket_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_jacket_1();
	this.instance.setTransform(-23.8,-61,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-23.8,-81.5,140,175.6);
p.frameBounds = [rect];


(lib.arie_dress_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_dress_8();
	this.instance.setTransform(-24.8,-57.8,0.838,0.838);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.8,-81.5,131.6,207.3);
p.frameBounds = [rect];


(lib.arie_dress_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_dress_6();
	this.instance.setTransform(-29.8,-59.8,0.838,0.838);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-29.8,-81.5,105.7,218.7);
p.frameBounds = [rect];


(lib.arie_dress_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_dress_5();
	this.instance.setTransform(-19.8,-61.8,0.838,0.838);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,96.4,225.9);
p.frameBounds = [rect];


(lib.arie_dress_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_dress_4();
	this.instance.setTransform(-27.8,-58.8,0.838,0.838);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-27.8,-81.5,105.7,214.6);
p.frameBounds = [rect];


(lib.arie_dress_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_dress_3();
	this.instance.setTransform(-23.8,-60.8,0.838,0.838);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-23.8,-81.5,94.8,300.7);
p.frameBounds = [rect];


(lib.arie_dress_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_dress_2();
	this.instance.setTransform(-52.8,-59.8,0.838,0.838);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-52.8,-81.5,123.3,320.9);
p.frameBounds = [rect];


(lib.arie_dress_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_top_1.png
	this.instance = new lib.ariel_dress_1();
	this.instance.setTransform(-19.8,-61.8,0.838,0.838);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_1();
	this.instance_1.setTransform(27,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.8,-81.5,89,218.4);
p.frameBounds = [rect];


(lib.animation_rubbing_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.animation_rubbing_2_mc();
	this.instance.setTransform(0,25,0.8,0.8,-45,0,0,0,62.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:45},19).to({rotation:-45},20).wait(1));

	// bg
	this.instance_1 = new lib.animation_rubbing_1_mc();
	this.instance_1.cache(-92,-52,184,104);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-61.3,180,111.4);
p.frameBounds = [rect, new cjs.Rectangle(-90,-64.1,180,114.1), new cjs.Rectangle(-90,-66.5,180,116.6), new cjs.Rectangle(-90,-68.5,180,118.5), new cjs.Rectangle(-90,-69.7,180,119.8), new cjs.Rectangle(-90,-70.3,180,120.3), new cjs.Rectangle(-90,-70.2,180,120.3), new cjs.Rectangle(-90,-69.5,180,119.6), new cjs.Rectangle(-90,-68.2,180,118.2), rect=new cjs.Rectangle(-90,-66.1,180,116.2), rect, new cjs.Rectangle(-90,-68.1,180,118.2), new cjs.Rectangle(-90,-69.5,180,119.6), new cjs.Rectangle(-90,-70.2,180,120.3), new cjs.Rectangle(-90,-70.3,180,120.4), new cjs.Rectangle(-90,-69.7,180,119.8), new cjs.Rectangle(-90,-68.5,180,118.6), new cjs.Rectangle(-90,-66.6,180,116.7), new cjs.Rectangle(-90,-64.1,180,114.2), new cjs.Rectangle(-90,-61.3,180,111.4), new cjs.Rectangle(-90,-63.9,180,114), new cjs.Rectangle(-90,-66.3,180,116.4), new cjs.Rectangle(-90,-68.2,180,118.3), new cjs.Rectangle(-90,-69.5,180,119.6), new cjs.Rectangle(-90,-70.2,180,120.2), new cjs.Rectangle(-90,-70.3,180,120.4), new cjs.Rectangle(-90,-69.8,180,119.9), new cjs.Rectangle(-90,-68.8,180,118.8), new cjs.Rectangle(-90,-67.1,180,117.2), new cjs.Rectangle(-90,-64.9,180,115), new cjs.Rectangle(-90,-67.1,180,117.1), new cjs.Rectangle(-90,-68.7,180,118.8), new cjs.Rectangle(-90,-69.8,180,119.9), new cjs.Rectangle(-90,-70.3,180,120.4), new cjs.Rectangle(-90,-70.3,180,120.3), new cjs.Rectangle(-90,-69.6,180,119.6), new cjs.Rectangle(-90,-68.3,180,118.3), new cjs.Rectangle(-90,-66.5,180,116.5), new cjs.Rectangle(-90,-64.1,180,114.2), new cjs.Rectangle(-90,-61.3,180,111.4)];


(lib.accessory_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.curtain_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-90,380,180);
p.frameBounds = [rect];


(lib.curtain_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EhZJApRIgrgrIgsArIjPAAIAAuTMC7ehEOMAAABShg");
	mask.setTransform(600,345.9);

	// graph
	this.instance = new lib.curtain_3_mc();
	this.instance.setTransform(600,300,1,1,0,0,0,600,300);
	this.instance.cache(-2,-2,1204,604);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,81.7,1200,518.3);
p.frameBounds = [rect];


(lib.curtain_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EhdvgpQIDPAAIAsArIAqgrMC25AAAIAAOUMi7eBENg");
	mask.setTransform(600,254.2);

	// graph
	this.instance = new lib.curtain_3_mc();
	this.instance.setTransform(600,300,1,1,0,0,0,600,300);
	this.instance.cache(-2,-2,1204,604);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,518.4);
p.frameBounds = [rect];


(lib.curtain_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{mid:22,end:59});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// decor
	this.instance = new lib.curtain_4_mc();
	this.instance.setTransform(600.1,299.7,0.333,0.333,0,0,0,0.1,-0.9);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(9).to({_off:false},0).to({regX:-0.1,regY:-1,scaleX:1,scaleY:1,x:599.9,y:309,alpha:1},10).wait(10).to({regX:0.1,regY:-0.9,scaleX:0.33,scaleY:0.33,x:600.1,y:299.7,alpha:0.012},20).to({_off:true},1).wait(10));

	// decor
	this.instance_1 = new lib.curtain_5_mc();
	this.instance_1.setTransform(600,300);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(4).to({_off:false},0).to({alpha:1},10).wait(20).to({alpha:0.012},15).to({_off:true},1).wait(10));

	// curtain_1
	this.instance_2 = new lib.curtain_1_mc();
	this.instance_2.setTransform(0,-600);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({y:0},9).wait(26).to({y:-600},24).wait(1));

	// curtain_2
	this.instance_3 = new lib.curtain_2_mc();
	this.instance_3.setTransform(0,600);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({y:0},9).wait(26).to({y:600},24).wait(1));

	// bg
	this.instance_4 = new lib.curtain_3_mc();
	this.instance_4.setTransform(600,300,1,1,0,0,0,600,300);
	this.instance_4._off = true;
	this.instance_4.cache(-2,-2,1204,604);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(14).to({_off:false},0).to({_off:true},21).wait(25));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,-610,1200,1820);
p.frameBounds = [rect, new cjs.Rectangle(0,-533.3,1200,1666.7), new cjs.Rectangle(0,-466.6,1200,1533.3), new cjs.Rectangle(0,-400,1200,1400), new cjs.Rectangle(0,-333.3,1200,1266.7), new cjs.Rectangle(0,-266.6,1200,1133.3), new cjs.Rectangle(0,-200,1200,1000), new cjs.Rectangle(0,-133.3,1200,866.7), new cjs.Rectangle(0,-66.6,1200,733.3), rect=new cjs.Rectangle(0,-10,1200,620), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(0,-25,1200,650), new cjs.Rectangle(0,-50,1200,700), new cjs.Rectangle(0,-75,1200,750), new cjs.Rectangle(0,-100,1200,800), new cjs.Rectangle(0,-125,1200,850), new cjs.Rectangle(0,-150,1200,900), new cjs.Rectangle(0,-175,1200,950), new cjs.Rectangle(0,-200,1200,1000), new cjs.Rectangle(0,-225,1200,1050), new cjs.Rectangle(0,-250,1200,1100), new cjs.Rectangle(0,-275,1200,1150), new cjs.Rectangle(0,-300,1200,1200), new cjs.Rectangle(0,-325,1200,1250), new cjs.Rectangle(0,-350,1200,1300), new cjs.Rectangle(0,-375,1200,1350), new cjs.Rectangle(0,-400,1200,1400), new cjs.Rectangle(0,-425,1200,1450), new cjs.Rectangle(0,-450,1200,1500), new cjs.Rectangle(0,-475,1200,1550), new cjs.Rectangle(0,-500,1200,1600), new cjs.Rectangle(0,-525,1200,1650), new cjs.Rectangle(0,-550,1200,1700), new cjs.Rectangle(0,-575,1200,1750), new cjs.Rectangle(0,-610,1200,1820)];


(lib.copyright_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.copyright_2_mc();
	this.instance.setTransform(0,200,0.6,0.6);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,y:0,alpha:1},9,cjs.Ease.get(-1)).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,110,300,180);
p.frameBounds = [rect, new cjs.Rectangle(-151.2,106.8,302.5,181.5), new cjs.Rectangle(-154.9,97.1,309.9,186), new cjs.Rectangle(-161.1,81.1,322.2,193.4), new cjs.Rectangle(-169.7,58.6,339.5,203.7), new cjs.Rectangle(-180.8,29.7,361.7,217.1), new cjs.Rectangle(-194.4,-5.5,388.9,233.4), new cjs.Rectangle(-210.4,-47.2,421,252.6), new cjs.Rectangle(-229,-95.4,458,274.8), new cjs.Rectangle(-250,-150,500,300)];


(lib.smoke_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2017 edapskov v 1.0
		*/
		this.gotoAndStop(0);
		this.smoke_mc.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
		/*
		
		*/
		var _that = this;
		var _intervalId;
		var _particles_arr = [];
		var _particleCount_num = 15;
		var _maxVelocity_num = 2;
		var bounds = this.smoke_mc.getBounds();
		var _canvasWidth_num = bounds.width;
		var _canvasHeight_num = bounds.height;
		this.smoke_mc.visible = false;
		/*
		
		*/
		function Particle()
		{
			/*
			
			*/
		    this.x_num = 0;
		    this.y_num = 0;
		    this.xVelocity_num = 0;
		    this.yVelocity_num = 0;
			/*
			
			*/
			this.smoke_img = new lib.smoke_1_img();
			_that.addChild(this.smoke_img);
			/*
			
			*/
		    this.updateFunc = function()
			{
				/*
				
				*/
		        this.x_num += this.xVelocity_num;
		        this.y_num += this.yVelocity_num;
				/*
				
				*/
		        if (this.x_num >= _canvasWidth_num)
				{
		            this.xVelocity_num = -this.xVelocity_num;
		            this.x_num = _canvasWidth_num;
		        }
		        else if (this.x_num <= 0)
				{
					this.xVelocity_num = -this.xVelocity_num;
					this.x_num = 0;
				}
				/*
				
				*/
		        if (this.y_num >= _canvasHeight_num)
				{
		            this.yVelocity_num = -this.yVelocity_num;
		            this.y_num = _canvasHeight_num;
		        }
		        else if (this.y_num <= 0)
				{
		            this.yVelocity_num = -this.yVelocity_num;
		            this.y_num = 0;
		        }
				/*
				
				*/
				this.smoke_img.x = this.x_num - 128;
				this.smoke_img.y = this.y_num - 128;
		    };
			/*
			
			*/
		    this.setPositionFunc = function(x, y)
			{
		        this.x_num = x;
		        this.y_num = y;
		    };
			/*
			
			*/
		    this.setVelocityFunc = function(x, y)
			{
		        this.xVelocity_num = x;
		        this.yVelocity_num = y;
		    };
		}
		/*
		
		*/
		function _updateFunc()
		{
			for(var prop in _particles_arr)
			{
				if(_particles_arr.hasOwnProperty(prop))
				{
					_particles_arr[prop].updateFunc();
				}
			}
		}
		/*
		
		*/
		function _generateRandomFunc(min, max)
		{
		    return Math.random() * (max - min) + min;
		}
		/*
		
		*/
		function _onTickIntervalFunc()
		{
			try
			{
				_updateFunc();
			}
			catch(event)
			{
				clearInterval(_intervalId);
				trace(event, 2);
			}
			finally
			{
				
			}
		}
		/*
		
		*/
		function _initFunc()
		{
			/*
			
			*/
			var particle;
			/*
			
			*/
			for(var i=0; i < _particleCount_num; ++i)
			{
				particle = new Particle();
				particle.setPositionFunc(_generateRandomFunc(0, _canvasWidth_num), _generateRandomFunc(0, _canvasHeight_num));
				particle.setVelocityFunc(_generateRandomFunc(-_maxVelocity_num, _maxVelocity_num), _generateRandomFunc(-_maxVelocity_num, _maxVelocity_num));
				_particles_arr.push(particle);
			}
			/*
			
			*/
			_intervalId = setInterval(_onTickIntervalFunc, 50);
		}
		/*
		
		*/
		_initFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// graph
	this.smoke_mc = new lib.smoke_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.smoke_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,800,300);
p.frameBounds = [rect];


(lib.photoflash_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// photoflash
	this.photoflash_mc = new lib.photoflash_3_mc();
	this.photoflash_mc.setTransform(400,-150);
	this.photoflash_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.photoflash_mc).wait(1));

	// area
	this.area_mc = new lib.photoflash_4_mc();
	this.area_mc.setTransform(670,470);

	this.timeline.addTween(cjs.Tween.get(this.area_mc).wait(1));

	// whiteBackground
	this.whiteBackground_mc = new lib.photoflash_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.whiteBackground_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-237,1200,837);
p.frameBounds = [rect];


(lib.photoflash_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2018 edapskov v 1.1
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
		/*
		
		*/
		this.body_mc.gotoAndStop(0);
		var _photoflash_mc = this.body_mc.photoflash_mc;
		_photoflash_mc.gotoAndStop(0);
		_photoflash_mc.visible = false;
		var _area_mc = this.body_mc.area_mc;
		_area_mc.gotoAndStop(0);
		var _area_bounds_obj = _area_mc.getBounds();
		_area_mc.visible = false;
		var _whiteBackground_mc = this.body_mc.whiteBackground_mc;
		_whiteBackground_mc.gotoAndStop(0);
		_whiteBackground_mc.visible = false;
		/*
		константы
		*/
		var _INTERVAL = 30;
		/*
		переменные
		*/
		var _currentUpdate_num = 0;
		var _totalUpdates_num = 50;
		var _interval_id = setInterval(_updateFunc, _INTERVAL);
		/*
		обновляем эффект
		*/
		function _updateFunc()
		{
			/*
			
			*/
			var randomScale_num = 1;
			/*
			
			*/
			try
			{
				/*
				
				*/
				_currentUpdate_num++;
				/*
				
				*/
				if (_currentUpdate_num == 1)
				{
					randomScale_num = Math.random() * (1 - 0.3) + 0.7;
					_photoflash_mc.scaleX = randomScale_num;
					_photoflash_mc.scaleY = randomScale_num;
					_photoflash_mc.x = _area_mc.x + (Math.random() * _area_bounds_obj.width);
					_photoflash_mc.y = _area_mc.y + (Math.random() * _area_bounds_obj.height);
					_photoflash_mc.rotation = 360 * Math.random();
					_photoflash_mc.visible = true;
					_photoflash_mc.gotoAndPlay(0);
				}
				else if (_currentUpdate_num == 4)
				{
					_whiteBackground_mc.visible = true;
				}
				else if (_currentUpdate_num == 6)
				{
					_photoflash_mc.visible = false;
					_whiteBackground_mc.visible = false;
				}
				else if (_currentUpdate_num >= _totalUpdates_num)
				{
					_totalUpdates_num = Math.round(Math.random() * 20) + 30;
					_currentUpdate_num = 0;
				}
			}
			catch(event)
			{
				clearInterval(_interval_id);
				console.log(event);
			}
			finally
			{
				
			}
		};
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.photoflash_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-237,1200,837);
p.frameBounds = [rect];


(lib.output_numbers_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// chars
	this.char_2 = new lib.output_numbers_3_mc();
	this.char_2.setTransform(26,0);

	this.char_1 = new lib.output_numbers_3_mc();

	this.char_0 = new lib.output_numbers_3_mc();
	this.char_0.setTransform(-26,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.char_0},{t:this.char_1},{t:this.char_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,92,40);
p.frameBounds = [rect];


(lib.output_numbers_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2017 edapskov v 3.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.chars_mc.gotoAndStop(0);
		/*
		
		*/
		var _INTERVAL = 100;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _value_str = "0";
		var _startValue_num = 0;
		var _finalValue_num = 0;
		var _duration_num = 0;
		var _partValue_num = 0;
		var _maxChars_num = Number(this.chars_mc.numChildren);
		var _idInterval;
		/*
		
		*/
		_updateValueFunc();
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		this.setAnimatedValueFunc = function(startValue_num, finalValue_num, duration_num, delay_num)
		{
			/*
			
			*/
			if(startValue_num === undefined)
			{
				startValue_num = 0;
			}
			else
			{
				startValue_num = Number(startValue_num);
			}
			/*
			
			*/
			if(finalValue_num === undefined)
			{
				finalValue_num = 0;
			}
			else
			{
				finalValue_num = Number(finalValue_num);
			}
			/*
			
			*/
			if(duration_num === undefined)
			{
				duration_num = 1;
			}
			else
			{
				duration_num = Number(duration_num);
			}
			/*
			
			*/
			if(delay_num === undefined)
			{
				delay_num = 0;
			}
			else
			{
				delay_num = Number(delay_num);
			}
			/*
			
			*/
			_value_num = startValue_num;
			_startValue_num = startValue_num;
			_finalValue_num = finalValue_num;
			_duration_num = duration_num;
			/*
			
			*/
			if(delay_num > 0)
			{
				setTimeout(_onStartIntervalFunc, delay_num * 1000);
			}
			else
			{
				_onStartIntervalFunc();
			}
		}
		/*
		
		*/
		function _onStartIntervalFunc()
		{
			var tick_num = (_duration_num * 1000) / _INTERVAL;
			_partValue_num = Math.ceil((_finalValue_num - _startValue_num) / tick_num);
			_idInterval = setInterval(_onTickIntervalFunc, _INTERVAL);
		}
		/*
		
		*/
		function _onTickIntervalFunc()
		{
			/*
			
			*/
			_value_num += _partValue_num;
			/*
			
			*/
			if(_value_num > _finalValue_num)
			{
				/*
				
				*/
				_value_num = _finalValue_num;
				/*
				
				*/
				clearInterval(_idInterval);
				/*
				
				*/
				var user_event = new createjs.Event("completed_animation");
				user_event.numberValue = _value_num;
				_that.dispatchEvent(user_event);
			}
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		function _updateValueFunc()
		{
			/*
			
			*/
			_value_str = _value_num.toString();
			_value_str = String(_value_str).trim();
			/*
			
			*/
			if(_value_str.length > _maxChars_num)
			{
				_value_str = _value_str.substr(0, _maxChars_num);
			}
			/*
			
			*/
			var i = _maxChars_num - 1;
			var j = _value_str.length - 1;
			var char_mc;
			while(i >= 0)
			{
				/*
				
				*/
				if(_that.chars_mc["char_" + i])
				{
					/*
					
					*/
					char_mc = _that.chars_mc["char_" + i];
					char_mc.name = "char_" + i;
					/*
					
					*/
					if(j >= 0)
					{
						char_mc.visible = true;
						char_mc.gotoAndStop(parseInt(_value_str.charAt(j)));
					}
					else
					{
						char_mc.visible = false;
						char_mc.gotoAndStop(0);
					}
				}
				/*
				
				*/
				i--;
				j--;
			}
		}
		/*
		
		*/
		function _getNumberValueFunc()
		{
			/*
			
			*/
			var result_num = parseInt(_value_str);
			/*
			
			*/
			if(isNaN(result_num))
			{
				result_num = 0;
			}
			/*
			
			*/
			return result_num;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// text
	this.chars_mc = new lib.output_numbers_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.chars_mc).wait(1));

	// bg
	this.instance = new lib.indicator_part_5_mc();
	this.instance.setTransform(60,0,0.899,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,124,40);
p.frameBounds = [rect];


(lib.TrackMove = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.parent.removeChild(this);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// animation
	this.instance = new lib.track_move_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.5,scaleY:0.5},29).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect, new cjs.Rectangle(-49.1,-49.1,98.3,98.3), new cjs.Rectangle(-48.2,-48.2,96.6,96.6), new cjs.Rectangle(-47.4,-47.4,94.9,94.9), new cjs.Rectangle(-46.5,-46.5,93.1,93.1), new cjs.Rectangle(-45.6,-45.6,91.4,91.4), new cjs.Rectangle(-44.8,-44.8,89.7,89.7), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-43.1,-43.1,86.2,86.2), new cjs.Rectangle(-42.2,-42.2,84.5,84.5), new cjs.Rectangle(-41.3,-41.3,82.8,82.8), new cjs.Rectangle(-40.5,-40.5,81.1,81.1), new cjs.Rectangle(-39.6,-39.6,79.3,79.3), new cjs.Rectangle(-38.7,-38.7,77.6,77.6), new cjs.Rectangle(-37.9,-37.9,75.9,75.9), new cjs.Rectangle(-37,-37,74.2,74.2), new cjs.Rectangle(-36.2,-36.2,72.4,72.4), new cjs.Rectangle(-35.3,-35.3,70.7,70.7), new cjs.Rectangle(-34.4,-34.4,69,69), new cjs.Rectangle(-33.6,-33.6,67.3,67.3), new cjs.Rectangle(-32.7,-32.7,65.5,65.5), new cjs.Rectangle(-31.8,-31.8,63.8,63.8), new cjs.Rectangle(-31,-31,62.1,62.1), new cjs.Rectangle(-30.1,-30.1,60.4,60.4), new cjs.Rectangle(-29.3,-29.3,58.6,58.6), new cjs.Rectangle(-28.4,-28.4,56.9,56.9), new cjs.Rectangle(-27.5,-27.5,55.2,55.2), new cjs.Rectangle(-26.7,-26.7,53.5,53.5), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-25,-25,50,50)];


(lib.remove_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.remove_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, new cjs.Rectangle(-40.8,-40.8,81.7,81.7), new cjs.Rectangle(-35,-35,70,70), new cjs.Rectangle(-40.8,-40.8,81.7,81.7)];


(lib.play_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_mc();
	this.instance.setTransform(0,-0.3,1,1,0,0,0,0,-0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.06,scaleY:1.06},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.06,scaleY:1.06,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-85,-85,170,170), new cjs.Rectangle(-90,-90,180,180)];


(lib.play_again_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_again_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.06,scaleY:1.06},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.06,scaleY:1.06,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-85,-85,170,170), new cjs.Rectangle(-90,-90,180,180)];


(lib.photo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.06,scaleY:1.06},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.06,scaleY:1.06,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-85,-85,170,170), new cjs.Rectangle(-90,-90,180,180)];


(lib.next_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.next_1_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.06,scaleY:1.06},14).to({scaleX:1,scaleY:1},20).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect, new cjs.Rectangle(-85.3,-85.3,170.7,170.7), new cjs.Rectangle(-85.7,-85.7,171.5,171.5), new cjs.Rectangle(-86,-86,172.1,172.1), new cjs.Rectangle(-86.4,-86.4,172.9,172.9), new cjs.Rectangle(-86.7,-86.7,173.6,173.6), new cjs.Rectangle(-87.1,-87.1,174.3,174.3), new cjs.Rectangle(-87.5,-87.5,175,175), new cjs.Rectangle(-87.8,-87.8,175.8,175.8), new cjs.Rectangle(-88.2,-88.2,176.5,176.5), new cjs.Rectangle(-88.5,-88.5,177.1,177.1), new cjs.Rectangle(-88.9,-88.9,177.9,177.9), new cjs.Rectangle(-89.3,-89.3,178.6,178.6), new cjs.Rectangle(-89.6,-89.6,179.3,179.3), new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-89.7,-89.7,179.6,179.6), new cjs.Rectangle(-89.5,-89.5,179.1,179.1), new cjs.Rectangle(-89.2,-89.2,178.6,178.6), new cjs.Rectangle(-89,-89,178.1,178.1), new cjs.Rectangle(-88.7,-88.7,177.6,177.6), new cjs.Rectangle(-88.5,-88.5,177,177), new cjs.Rectangle(-88.2,-88.2,176.5,176.5), new cjs.Rectangle(-88,-88,176,176), new cjs.Rectangle(-87.7,-87.7,175.5,175.5), new cjs.Rectangle(-87.5,-87.5,175,175), new cjs.Rectangle(-87.2,-87.2,174.5,174.5), new cjs.Rectangle(-87,-87,174,174), new cjs.Rectangle(-86.7,-86.7,173.5,173.5), new cjs.Rectangle(-86.5,-86.5,173,173), new cjs.Rectangle(-86.2,-86.2,172.5,172.5), new cjs.Rectangle(-86,-86,172,172), new cjs.Rectangle(-85.7,-85.7,171.5,171.5), new cjs.Rectangle(-85.4,-85.4,171,171), new cjs.Rectangle(-85.2,-85.2,170.5,170.5), new cjs.Rectangle(-85,-85,170,170)];


(lib.nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.body_nav_mc();
	this.instance.setTransform(-5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.9,scaleY:0.9,x:5},19).to({scaleX:1,scaleY:1,x:-5},30).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmDGEQihihAAjjQAAjiChihQCgihDjAAQDkAACgChQCiChgBDiQABDjiiChQigChjkAAQjjAAigihg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(50));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.more_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.06,scaleY:1.06},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.06,scaleY:1.06,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-85,-85,170,170), new cjs.Rectangle(-90,-90,180,180)];


(lib.more_games_2_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.06,scaleY:1.06},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.06,scaleY:1.06,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-85,-85,170,170), new cjs.Rectangle(-90,-90,180,180)];


(lib.logo_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AH0MEQhoAhhlgZQhugbgnhSQgWAjgqAZQgoAXgwAKQgxAJgugFQgwgGgfgUQgeANguALQhCARgrgFQg8gIgYg0QgQAUgdASQgaAQghAMQhWAehTgPQhfgRgdhFQgRgmAKgoQAdh4ANh2QARiRgOhfQgjALggAAQg5gCgigoQhtBjiGArQiQAviDgjQi3gxgEhuQgDgXAJgrIAliwQhJgbgwhAQg3hHAGhYQADhPA8hKQBFhTCDg9QBUgoBigWQBsgZBiAEQDuAIBXClQBzgwBNAsQA5gnA+ABQBEAAApAwQBMg1BUgOQA9gLA4ANQA+APAnAoQAjgdA0gUQA1gUA1gFQB+gLA1BKQApgZA0gPQA2gOAzABIASgwQBehJAkgRQBEghBYAJQBHAIAoAsQApAsABBGQA0hBB5ARQBFAJAsAfQAzAkAIA9QBdAAA0A8QBKgXBQAbQBIAZApBDQAlA9ACBWQADBTgfBTQggBUg7A/QhgByiRAhIAPAwIguAsIgWAHQhbAdgjAHQhIAOg1gSQgqgQgggjIggAiIgQAAQATBjgiBnQgiBphLBFQgYAagbAVQhLA4hbAHIgZABQhOAAhFgng");

	// animation
	this.instance = new lib.logo_4_mc();
	this.instance.setTransform(-300,0,1,1,30);
	this.instance.cache(-77,-252,154,504);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:300},29).wait(71));

	// graph
	this.instance_1 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-90,380,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.credits_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_mc();
	this.instance.setTransform(0,0,0.964,0.964);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.96,scaleY:0.96,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-135,-57.8,270,115.7);
p.frameBounds = [rect, new cjs.Rectangle(-140,-60,280,120), new cjs.Rectangle(-135,-57.8,270,115.7), new cjs.Rectangle(-140,-60,280,120)];


(lib.banner_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.banner_body_2_mc();
	this.instance.setTransform(0,0,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.banner_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.banner_body_1_mc();
	this.instance.setTransform(0,0,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.redirect_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.cancelRedirect_btn = new lib.cancel_redirect_btn();
	this.cancelRedirect_btn.setTransform(400,510);
	new cjs.ButtonHelper(this.cancelRedirect_btn, 0, 1, 2, false, new lib.cancel_redirect_btn(), 3);

	this.playRedirect_btn = new lib.play_redirect_btn();
	this.playRedirect_btn.setTransform(400,380);
	new cjs.ButtonHelper(this.playRedirect_btn, 0, 1, 2, false, new lib.play_redirect_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.playRedirect_btn},{t:this.cancelRedirect_btn}]}).wait(1));

	// banner
	this.banner_mc = new lib.redirect_5_mc();
	this.banner_mc.setTransform(400,194);

	this.timeline.addTween(cjs.Tween.get(this.banner_mc).wait(1));

	// bg
	this.instance = new lib.redirect_4_mc();
	this.instance.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_24_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.preloader_28_mc();
	this.instance.setTransform(-0.3,0.6,1,1,0,0,0,11.5,11.5);

	this.instance_1 = new lib.preloader_22_mc();
	this.instance_1.setTransform(-0.7,-0.8,1,1,0,0,0,1.6,2.6);

	this.instance_2 = new lib.preloader_26_mc();
	this.instance_2.setTransform(0,0,1,1,0,0,0,18,18);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.preloader_21_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_105 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(105).call(this.frame_105).wait(1));

	// graph
	this.instance = new lib.preloader_24_mc();
	this.instance.setTransform(-161.7,-27.6,0.466,0.466,132);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(102).to({_off:false},0).wait(4));

	// graph
	this.instance_1 = new lib.preloader_24_mc();
	this.instance_1.setTransform(-146.6,-10.4,0.717,0.717,132);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(92).to({_off:false},0).wait(14));

	// graph
	this.instance_2 = new lib.preloader_24_mc();
	this.instance_2.setTransform(-161.7,5.3,1.74,1.74,132);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(84).to({_off:false},0).wait(22));

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhEFmQgjgbgaAAQgaAAgjAbQgVARg1A0QA0g1AQgUQAcgkAAgaQAAgagcgkQgQgUg0g1QA1A0AVARQAjAcAaAAQAaAAAjgcQAVgRAzg0QgyA1gRAUQgbAkAAAaQAAAaAbAkQARAUAyA1Qgzg0gVgRgADMgLQgQAAgrAoQAmglADgNQAEgSggghIgMALIAMgMIgOgNIAOANQAOgPgDgLQgDgHgUgVQAYAYAJAAQAJAAAYgYQgYAZAAAJQAAAIAYAZQgVgVgHgDQgKgDgQAOQAiAhARgEQAOgDAogmQgrArAAAPQAAAPAtAsQgugrgPAAgAhplcQgQgBgrArQAqgsAAgOQAAgQgtguQAuAtAQAAQAPAAAugtQgtAuAAAQQAAAOAqAsQgrgrgPABg");
	this.shape.setTransform(-156.1,-9.1,0.511,0.511);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(84).to({_off:false},0).wait(22));

	// graph
	this.instance_3 = new lib.preloader_3_tween("synched",0);
	this.instance_3.setTransform(1191.4,271.6,4.528,4.528);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(56).to({_off:false},0).to({scaleX:1,scaleY:1,x:134.8,y:49.4,alpha:1},23,cjs.Ease.get(1)).to({scaleX:0.94,scaleY:0.94,x:117.7,y:45.4},2,cjs.Ease.get(-1)).to({scaleX:1,scaleY:1,x:134.8,y:49.4},2).wait(23));

	// graph
	this.instance_4 = new lib.preloader_1_tween("synched",0);
	this.instance_4.setTransform(-0.3,1.6);
	this.instance_4.alpha = 0;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(22).to({_off:false},0).to({alpha:1},3).to({alpha:0},4).to({alpha:1},3).to({alpha:0.57},2).to({alpha:1},2).to({startPosition:0},30).wait(40));

	// graph
	this.instance_5 = new lib.preloader_2_tween("synched",0);
	this.instance_5.setTransform(-1.5,7.3,0.046,0.046);
	this.instance_5.alpha = 0;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1).to({_off:false},0).to({scaleX:1,scaleY:1,x:-0.3,y:1.6,alpha:1},13).to({scaleX:0.88,scaleY:0.88},4).to({scaleX:1,scaleY:1},4).to({startPosition:0},44).wait(40));

	// graph
	this.instance_6 = new lib.preloader_4_tween("synched",0);
	this.instance_6.setTransform(-1.5,7.6,0.046,0.046);
	this.instance_6.alpha = 0;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1).to({_off:false},0).to({scaleX:1,scaleY:1,alpha:1},13).to({scaleX:0.9,scaleY:0.9},4).to({scaleX:1,scaleY:1},4).to({startPosition:0},44).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, new cjs.Rectangle(-11.6,3.8,20.1,9.1), new cjs.Rectangle(-27.7,-2.2,52.4,23.8), new cjs.Rectangle(-43.9,-8.3,84.7,38.5), new cjs.Rectangle(-60,-14.3,117,53.2), new cjs.Rectangle(-76.2,-20.4,149.3,67.9), new cjs.Rectangle(-92.3,-26.5,181.6,82.6), new cjs.Rectangle(-108.4,-32.5,213.9,97.3), new cjs.Rectangle(-124.6,-38.6,246.2,111.9), new cjs.Rectangle(-140.8,-44.6,278.5,126.6), new cjs.Rectangle(-156.9,-50.7,310.8,141.3), new cjs.Rectangle(-173.1,-56.7,343.1,156), new cjs.Rectangle(-189.2,-62.7,375.4,170.7), new cjs.Rectangle(-205.3,-68.8,407.7,185.3), new cjs.Rectangle(-221.5,-74.9,440,200), new cjs.Rectangle(-215.8,-72.7,428.5,194.8), new cjs.Rectangle(-210,-70.6,417,189.6), new cjs.Rectangle(-204.3,-68.4,405.5,184.3), new cjs.Rectangle(-198.5,-66.2,393.9,179.1), new cjs.Rectangle(-204.2,-68.4,405.4,184.3), new cjs.Rectangle(-210,-70.6,417,189.6), new cjs.Rectangle(-215.7,-72.7,428.5,194.8), rect=new cjs.Rectangle(-221.5,-74.9,440,200), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-221.5,-120.7,440,320.1), new cjs.Rectangle(-221.5,-113.4,440,298.8), new cjs.Rectangle(-221.5,-106.7,440,278.5), new cjs.Rectangle(-221.5,-100.3,440,259.2), new cjs.Rectangle(-221.5,-94.1,440,240.9), new cjs.Rectangle(-221.5,-88.3,440,223.4), new cjs.Rectangle(-221.5,-82.7,440,207.9), new cjs.Rectangle(-221.5,-77.5,440,202.6), rect=new cjs.Rectangle(-221.5,-74.9,440,200), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_20_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"end":120});

	// timeline functions:
	this.frame_120 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(120).call(this.frame_120).wait(1));

	// logo
	this.logo_mc = new lib.preloader_21_mc();
	this.logo_mc.setTransform(-1.8,130.1,0.85,0.855,0,0,0,-2.1,152.1);

	this.timeline.addTween(cjs.Tween.get(this.logo_mc).wait(121));

	// animation
	this.instance = new lib.preloader_29_mc();
	this.instance.alpha = 0.262;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(121));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(6.8,-4,8,8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.preloader_12_mc();
	this.instance.setTransform(0,0,1.25,1.25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.preloader_10_mc();
	this.instance_1.setTransform(0,0,1.333,1.333);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-408.1,-141.4,528.1,282.8);
p.frameBounds = [rect];


(lib.preloader_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.preloader_3_mc();
	this.indicator_mc.setTransform(150,15,1,1,0,0,0,150,15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-450,-25,610,50);
p.frameBounds = [rect];


(lib.InstructionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(750,50);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// text
	this.text = new cjs.Text("instruction", "46px 'Lobster 1.4'", "#FF0000");
	this.text.lineHeight = 60;
	this.text.lineWidth = 278;
	this.text.setTransform(272,256);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	// screen
	this.screen_mc = new lib.instruction_1_mc();
	this.screen_mc.setTransform(600,300,1,1,0,0,0,600,300);

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.top_8_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_top_8_1();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("An1JqIgrtJIHVmrICFAAIF+EyIBpJHImyGcg");
	this.shape.setTransform(1.5,59.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53,-5.4,109.1,130.4);
p.frameBounds = [rect];


(lib.top_8_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_top_8_1();
	this.instance.setTransform(-25,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkYLKIklpuIEtsnIJYgCID2E1IjkRmg");
	this.shape.setTransform(-5.6,66.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63,-5.8,114.9,143.8);
p.frameBounds = [rect];


(lib.top_8_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_top_8_2();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlPKbIiXtpIFpnQIDVAAIGPIHIjFM2g");
	this.shape.setTransform(1.6,61.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.2,-5.9,97.6,134.4);
p.frameBounds = [rect];


(lib.top_7_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_top_7_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArhIyIgOvxIGanAIDJgBIGOE2IHuVUIhTB3g");
	this.shape.setTransform(22.3,84.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.1,-5.2,150.6,179.5);
p.frameBounds = [rect];


(lib.top_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_top_7_2();
	this.instance.setTransform(-25.6,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlOI/IiUq4IGlnPIC+gFIFiHSIiMLJg");
	this.shape.setTransform(-1.6,54.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.9,-4.8,96.7,118.2);
p.frameBounds = [rect];


(lib.top_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_top_7_1();
	this.instance.setTransform(-25,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqQN7IA22dIHAlyIC9gBIFrGcIEDUYIhDAwIpYkJIn0FQg");
	this.shape.setTransform(7,86.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.8,-5.7,132.6,183.8);
p.frameBounds = [rect];


(lib.top_6_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_top_6_1();
	this.instance.setTransform(-25.2,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Am9LjIhYxdIHcl0IDBgFIFaEjIA0DQIlfP0g");
	this.shape.setTransform(-3.6,71.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-56.9,-3.8,106.8,151.4);
p.frameBounds = [rect];


(lib.top_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_top_6_1();
	this.instance.setTransform(-25.8,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AhkN0In/nmIHJ0BIL+gHIg0SjIjlJSg");
	this.shape.setTransform(-15.1,82.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-76.4,-6.8,125.3,178.3);
p.frameBounds = [rect];


(lib.top_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_top_6_1();
	this.instance.setTransform(-25.4,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmDLmIiBxZIHMlwICxgCIGMG8IiuQPg");
	this.shape.setTransform(-3.6,71.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.3,-3.1,103.6,148.5);
p.frameBounds = [rect];


(lib.top_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_top_5_1();
	this.instance.setTransform(-25.2,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoFkKIHkoUICvgCIF4HMIjdRrIrJAKg");
	this.shape.setTransform(-5.4,76.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.3,-3.4,103.8,160.3);
p.frameBounds = [rect];


(lib.top_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_top_5_1();
	this.instance.setTransform(-25.7,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApoKIIgciLIEQsyIF8mWIDyAAIGLEbIivR8g");
	this.shape.setTransform(-14.5,67.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-79.1,-4.5,129.1,143.3);
p.frameBounds = [rect];


(lib.top_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_top_5_2();
	this.instance.setTransform(-25.5,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApCLtIBDxzIF2ltIDAAAIG7HMIBRO9IigBdg");
	this.shape.setTransform(3.2,72.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.7,-3,115.9,151.2);
p.frameBounds = [rect];


(lib.top_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_top_4_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqpKoIgPwxIGEmiIC3AAIFeD9IHYUTIgqBHg");
	this.shape.setTransform(20.3,77);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.4,-4.2,139.5,163);
p.frameBounds = [rect];


(lib.top_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_top_4_1();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap5D6ID1rYIFvltIDbgBIGbDyIAZIZIvzOMIisACg");
	this.shape.setTransform(-8.3,79.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.7,-4.8,126.9,169.2);
p.frameBounds = [rect];


(lib.top_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_top_4_2();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlpN5Iit0uIG8nDICpACIHHIAIjUTvg");
	this.shape.setTransform(-1.1,81.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.6,-7.3,107,178.7);
p.frameBounds = [rect];


(lib.top_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_top_3_1();
	this.instance.setTransform(-25.4,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArKJSIgQvzIGvmtIDFABIFfEpIHiUIIg9Brg");
	this.shape.setTransform(19.3,80.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.9,-4.4,146.4,169.5);
p.frameBounds = [rect];


(lib.top_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_top_3_1();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnmhuIFunhIEHgDIFYHiIiWK+IrHAFg");
	this.shape.setTransform(-0.2,53.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.9,-5.7,97.6,119.1);
p.frameBounds = [rect];


(lib.top_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_top_3_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmVLRIhbwKIGtmXICwABIGEGqIh+P2g");
	this.shape.setTransform(-2.6,68.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.9,-3.4,102,144.4);
p.frameBounds = [rect];


(lib.top_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_top_3_2();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Am2J6IghueIGKm0ICYABIGNHyIk7O+g");
	this.shape.setTransform(-0.4,67.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.6,-5.6,94.5,146);
p.frameBounds = [rect];


(lib.top_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_top_2_1();
	this.instance.setTransform(-25.2,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnWLmIgnwvIGFm5ID5AAIFMF3IAxG7IlbLTg");
	this.shape.setTransform(-1.1,73.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-52.1,-3.5,102.2,154.4);
p.frameBounds = [rect];


(lib.top_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_top_2_1();
	this.instance.setTransform(-25.4,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AozMMIAjybIGRmCIDagBIFjHLIB2QMIiXBOg");
	this.shape.setTransform(1.2,76);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59,-2.7,119.1,160.7);
p.frameBounds = [rect];


(lib.top_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_top_2_1();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AleLHIjFwSIICmpIC0gBIGRHKIkXQhg");
	this.shape.setTransform(-6.6,70.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-61.4,-5.2,109.8,151.7);
p.frameBounds = [rect];


(lib.top_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_top_1_1();
	this.instance.setTransform(-25.7,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Am9J7Ig1sBIG+n8IDDABIFkHQIjpM0g");
	this.shape.setTransform(-5.2,60.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.1,-3.8,99.9,128.8);
p.frameBounds = [rect];


(lib.top_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_top_1_1();
	this.instance.setTransform(-25,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aj1LFIk3o7IEXtQIJlAAIDdEmIiuRng");
	this.shape.setTransform(-6.5,65.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63,-5.5,112.4,142.3);
p.frameBounds = [rect];


(lib.top_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_top_1_1();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlvLYIiiw1IHEmZIC6AAIGlHzIjkP6g");
	this.shape.setTransform(-2.8,70.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.8,-5.2,106.1,152);
p.frameBounds = [rect];


(lib.top_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_top_1_2();
	this.instance.setTransform(-25,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Argk1IgViEINvmvICSADIHpHEIjLRyImsCYg");
	this.shape.setTransform(-23.4,82.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.2,-4.6,151.6,174.7);
p.frameBounds = [rect];


(lib.location_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.check_1_mc();
	this.instance.setTransform(100,75,0.833,0.833);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_4_img();
	this.instance_1.setTransform(-140,-140);

	this.instance_2 = new lib.location_1_4_img();
	this.instance_2.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, new cjs.Rectangle(-140,-140,290,280)];


(lib.location_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.check_1_mc();
	this.instance.setTransform(100,75,0.833,0.833);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_3_img();
	this.instance_1.setTransform(-140,-140);

	this.instance_2 = new lib.location_1_3_img();
	this.instance_2.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, new cjs.Rectangle(-140,-140,290,280)];


(lib.location_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.check_1_mc();
	this.instance.setTransform(100,75,0.833,0.833);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_2_img();
	this.instance_1.setTransform(-140,-140);

	this.instance_2 = new lib.location_1_2_img();
	this.instance_2.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, new cjs.Rectangle(-140,-140,290,280)];


(lib.location_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.check_1_mc();
	this.instance.setTransform(100,75,0.833,0.833);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_1_img();
	this.instance_1.setTransform(-140,-140);

	this.instance_2 = new lib.location_1_1_img();
	this.instance_2.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, new cjs.Rectangle(-140,-140,290,280)];


(lib.jacket_8_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_jacket_8();
	this.instance.setTransform(-25.6,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aq1HNIAHvTIGQmCIB5ACIFJDsIISVtIrfC2g");
	this.shape.setTransform(21.2,85.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.4,-4.7,140.1,181);
p.frameBounds = [rect];


(lib.jacket_8_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_jacket_8_1();
	this.instance.setTransform(-25.6,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AloLRIh3vaIGcnLICVgBIGOHNIiPPeg");
	this.shape.setTransform(-2.5,68.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.6,-4.2,96.2,145.3);
p.frameBounds = [rect];


(lib.jacket_7_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_jacket_7();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArdOCIB75pIGbknIB2gCIFVE1IHaS1ItiI3g");
	this.shape.setTransform(12.5,101.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60.8,-2.5,146.8,208.3);
p.frameBounds = [rect];


(lib.jacket_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_jacket_7_1();
	this.instance.setTransform(-24.6,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqGNbIBL1MIGxmrIC4ACIGVHFIDER1IrRD8g");
	this.shape.setTransform(4.1,87.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60.6,-4.7,129.5,185);
p.frameBounds = [rect];


(lib.jacket_6_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_jacket_6();
	this.instance.setTransform(-24.8,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsZUvMAEBgkcIF/mCIDmAAIEyEhIGbSlIg0UYg");
	this.shape.setTransform(4.5,135.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.6,-4,160.1,294.3);
p.frameBounds = [rect];


(lib.jacket_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_jacket_6_1();
	this.instance.setTransform(-25.1,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqKMhIBa05IHAluICvgDIGDG+IDJTbIg0ApIyeBRg");
	this.shape.setTransform(2.4,86.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62.7,-4.1,132.5,181.2);
p.frameBounds = [rect];


(lib.jacket_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_jacket_5();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqwM7IAozhIGZmXICwgBIFKE+IGlT6IgmBFg");
	this.shape.setTransform(15.2,78.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.7,-4.4,140.8,168.3);
p.frameBounds = [rect];


(lib.jacket_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_jacket_5_1();
	this.instance.setTransform(-25.4,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqWVMMABogkQIHRmRIDZgCIGAIqMACbAiFg");
	this.shape.setTransform(-1.3,133.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70.1,-3.4,142.2,288.8);
p.frameBounds = [rect];


(lib.jacket_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_jacket_4();
	this.instance.setTransform(-24.8,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArlOUIBt5SIGTk6IDRAEIE7E6IG/S+IsKH1g");
	this.shape.setTransform(13.4,97.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60.9,-4.1,148.6,203.5);
p.frameBounds = [rect];


(lib.jacket_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_jacket_4_1();
	this.instance.setTransform(-25.2,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AosrvIGul8IDBAAIGuG8IBZaYIyTCDg");
	this.shape.setTransform(3.1,109.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64.8,-3.5,143.8,233);
p.frameBounds = [rect];


(lib.jacket_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_jacket_3();
	this.instance.setTransform(-24.8,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqjlrIHFnNICZABIFGFLIGjUBI03Akg");
	this.shape.setTransform(16.2,77.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-51.4,-4.9,139.1,170.1);
p.frameBounds = [rect];


(lib.jacket_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_jacket_3_1();
	this.instance.setTransform(-25.6,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlQHXIiPvhIF2nbIDwgDIFZHyIiNW1IiIAqg");
	this.shape.setTransform(-1.3,96.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.3,-3.9,96.1,201.5);
p.frameBounds = [rect];


(lib.jacket_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_jacket_2();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsoUlMAFHgksIFulVIC7ACIE/EZIGiR5IgsUlg");
	this.shape.setTransform(2.9,133.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-78,-4.2,163.1,293.5);
p.frameBounds = [rect];


(lib.jacket_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_jacket_2_1();
	this.instance.setTransform(-24.9,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqsU3MACWgkrIG8lYICqACIGSHyMADLAilg");
	this.shape.setTransform(0.6,133.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.6,-2.6,142.2,287);
p.frameBounds = [rect];


(lib.jacket_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_jacket_1();
	this.instance.setTransform(-25.7,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AraHvIAKwBIGZmHIDlAAIE2EtIH3T/IhyCoIqLBfg");
	this.shape.setTransform(20.5,87.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-52.6,-4.5,146.4,184.6);
p.frameBounds = [rect];


(lib.jacket_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_jacket_1_1();
	this.instance.setTransform(-25.2,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap+NZIBQ1pIGZl2IDEgBIGRG4IC/R5IkmBeImEiyIlgEyg");
	this.shape.setTransform(2.9,85.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-61,-4.9,128,181.7);
p.frameBounds = [rect];


(lib.indicator_part_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// shadow
	this.instance = new lib.indicator_part_3_mc();
	this.instance.alpha = 0.5;
	this.instance.cache(-2,-2,364,36);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("A5mCgQhCAAgwgwQgugugBhCQABhAAugwQAwguBCgBIZbAAIALANIAMgNIZbAAQBCABAwAuQAuAwABBAQgBBCguAuQgwAwhCAAg");
	mask.setTransform(180,16);

	// text
	this.output_numbers_comp = new lib.output_numbers_1_mc();
	this.output_numbers_comp.setTransform(150.1,-39.4,0.6,0.6,0,0,0,0.1,1);

	this.output_numbers_comp.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.output_numbers_comp).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_part_2_mc();

	this.indicator_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.instance_1 = new lib.indicator_part_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,360,32);
p.frameBounds = [rect];


(lib.hint_rub_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// graph
	this.instance = new lib.animation_rubbing_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-61.3,180,111.4);
p.frameBounds = [rect, rect];


(lib.hint_rub_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		if(this.body_mc)
		{
			if(createjs.Touch.isSupported())
			{
				this.body_mc.gotoAndStop(1);
			}
			else
			{
				this.body_mc.gotoAndStop(0);
			}
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.hint_rub_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-61.3,180,111.4);
p.frameBounds = [rect];


(lib.heroes_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// heroes
	this.hero_2 = new lib.elsa();
	this.hero_2.setTransform(352.3,314.6,0.676,0.676,0,0,0,62.5,549.9);

	this.hero_1 = new lib.mulan();
	this.hero_1.setTransform(107,320.1,0.545,0.545,0,0,0,40.4,477.3);

	this.hero_4 = new lib.ariel();
	this.hero_4.setTransform(651.8,319,0.676,0.676,0,0,0,50,522.3);

	this.hero_3 = new lib.tiana();
	this.hero_3.setTransform(480.4,307.4,0.727,0.727,0,0,0,41.8,429.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hero_3,p:{regX:41.8,scaleX:0.727,scaleY:0.727,x:480.4,y:307.4}},{t:this.hero_4,p:{regX:50,scaleX:0.676,scaleY:0.676,x:651.8,y:319}},{t:this.hero_1,p:{scaleX:0.545,scaleY:0.545,x:107,y:320.1}},{t:this.hero_2,p:{regX:62.5,scaleX:0.676,scaleY:0.676,x:352.3,y:314.6}}]}).to({state:[{t:this.hero_1,p:{scaleX:0.981,scaleY:0.981,x:307.7,y:551.3}}]},1).to({state:[{t:this.hero_2,p:{regX:62.6,scaleX:0.993,scaleY:0.993,x:464.2,y:472}}]},1).to({state:[{t:this.hero_3,p:{regX:41.9,scaleX:0.995,scaleY:0.995,x:389.7,y:417.4}}]},1).to({state:[{t:this.hero_4,p:{regX:50.1,scaleX:0.991,scaleY:0.991,x:424.7,y:467.7}}]},1).to({state:[{t:this.hero_3,p:{regX:41.8,scaleX:0.727,scaleY:0.727,x:480.4,y:307.4}},{t:this.hero_4,p:{regX:50,scaleX:0.676,scaleY:0.676,x:651.8,y:319}},{t:this.hero_1,p:{scaleX:0.545,scaleY:0.545,x:107,y:320.1}},{t:this.hero_2,p:{regX:62.5,scaleX:0.676,scaleY:0.676,x:352.3,y:314.6}}]},1).to({state:[{t:this.hero_1,p:{scaleX:0.981,scaleY:0.981,x:307.7,y:551.3}}]},1).to({state:[{t:this.hero_2,p:{regX:62.6,scaleX:0.993,scaleY:0.993,x:464.2,y:472}}]},1).to({state:[{t:this.hero_3,p:{regX:41.9,scaleX:0.995,scaleY:0.995,x:389.7,y:417.4}}]},1).to({state:[{t:this.hero_4,p:{regX:50.1,scaleX:0.991,scaleY:0.991,x:424.7,y:467.7}}]},1).to({state:[{t:this.hero_3,p:{regX:41.8,scaleX:0.727,scaleY:0.727,x:480.4,y:307.4}},{t:this.hero_4,p:{regX:50,scaleX:0.676,scaleY:0.676,x:651.8,y:319}},{t:this.hero_1,p:{scaleX:0.545,scaleY:0.545,x:107,y:320.1}},{t:this.hero_2,p:{regX:62.5,scaleX:0.676,scaleY:0.676,x:352.3,y:314.6}}]},1).to({state:[{t:this.hero_1,p:{scaleX:0.981,scaleY:0.981,x:307.7,y:551.3}}]},1).to({state:[{t:this.hero_2,p:{regX:62.6,scaleX:0.993,scaleY:0.993,x:464.2,y:472}}]},1).to({state:[{t:this.hero_3,p:{regX:41.9,scaleX:0.995,scaleY:0.995,x:389.7,y:417.4}}]},1).to({state:[{t:this.hero_4,p:{regX:50.1,scaleX:0.991,scaleY:0.991,x:424.7,y:467.7}}]},1).wait(1));

	// bg
	this.instance = new lib.background_3_img();
	this.instance.setTransform(-200,0);

	this.instance_1 = new lib.background_4_img();
	this.instance_1.setTransform(-200,0);

	this.instance_2 = new lib.background_5_img();
	this.instance_2.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},5).to({state:[{t:this.instance_2}]},5).wait(5));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,603.6);
p.frameBounds = [rect, new cjs.Rectangle(-200,0,1200,1056.7), new cjs.Rectangle(-200,0,1200,896.6), new cjs.Rectangle(-200,0,1200,816.2), new cjs.Rectangle(-200,0,1200,879), new cjs.Rectangle(-200,0,1200,603.6), new cjs.Rectangle(-200,0,1200,1056.7), new cjs.Rectangle(-200,0,1200,896.6), new cjs.Rectangle(-200,0,1200,816.2), new cjs.Rectangle(-200,0,1200,879), new cjs.Rectangle(-200,0,1200,603.6), new cjs.Rectangle(-200,0,1200,1056.7), new cjs.Rectangle(-200,0,1200,896.6), new cjs.Rectangle(-200,0,1200,816.2), new cjs.Rectangle(-200,0,1200,879)];


(lib.heroes_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// heroes
	this.model_4 = new lib.elsa_main();
	this.model_4.setTransform(391.7,315,0.676,0.676,0,0,0,62.5,549.9);

	this.model_1 = new lib.mulan_main();
	this.model_1.setTransform(171.1,321.6,0.545,0.545,0,0,0,40.4,477.3);

	this.model_3 = new lib.ariel_main();
	this.model_3.setTransform(642.3,322.8,0.676,0.676,0,0,0,50,522.3);

	this.model_2 = new lib.tiana_main();
	this.model_2.setTransform(485.3,307.7,0.727,0.727,0,0,0,41.8,429.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.model_2},{t:this.model_3},{t:this.model_1},{t:this.model_4}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(77.4,32.3,666.7,571.7);
p.frameBounds = [rect];


(lib.dress_8_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_dress_8();
	this.instance.setTransform(-25.5,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqoQUIAT7xIFjltID+gDIFZEvIGERIInVMkg");
	this.shape.setTransform(16.6,103.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-51.6,-7.2,136.4,220.6);
p.frameBounds = [rect];


(lib.dress_6_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_dress_6();
	this.instance.setTransform(-25,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtsAIF5lpIDZgBIFAEoIgYenIuxAGg");
	this.shape.setTransform(-4.7,111.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.8,-2,105.7,226.4);
p.frameBounds = [rect];


(lib.dress_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_dress_5();
	this.instance.setTransform(-25.4,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnlJPIAA2QIFfmMIENAAIFXFAIAIfYIsfCDg");
	this.shape.setTransform(1.6,118.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47,-4.5,98.3,246.2);
p.frameBounds = [rect];


(lib.dress_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_dress_4();
	this.instance.setTransform(-25.5,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnbRDIgN7qIGKm0IDVADIFyHgIAAbUg");
	this.shape.setTransform(-1,106);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.3,-5.6,105.7,223.3);
p.frameBounds = [rect];


(lib.dress_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_dress_3();
	this.instance.setTransform(-25.5,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnfsIIFcnKIDiAAIGBHKIi9fJIouASg");
	this.shape.setTransform(-0.4,120);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.3,-3.5,97,304.2);
p.frameBounds = [rect];


(lib.dress_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_dress_2();
	this.instance.setTransform(-25.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnEUTMgAmgigIGcn+IC+AAIF7HRMgC2AlGg");
	this.shape.setTransform(-2.2,137);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-78.1,-5,125.1,326);
p.frameBounds = [rect];


(lib.dress_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.arie_dress_1();
	this.instance.setTransform(-25.2,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnNR8Ige9BIGXm1IDXgBIFpG8IhYc7g");
	this.shape.setTransform(-1.7,110.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.9,-4.2,98.4,229.7);
p.frameBounds = [rect];


(lib.closet4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.respirator_0 = new lib.respirator_0_mc();
	this.respirator_0.setTransform(-211,-90);

	this.bottom_0 = new lib.bottom_0_mc();
	this.bottom_0.setTransform(-211,-20);

	this.dress_0 = new lib.dress_0_mc();
	this.dress_0.setTransform(-211,-170);

	this.jacket_0 = new lib.jacket_0_mc();
	this.jacket_0.setTransform(-211,-170);

	this.shoes_0 = new lib.shoes_0_mc();
	this.shoes_0.setTransform(-211,-120);

	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(-211,-110);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.respirator_0}]}).to({state:[{t:this.bottom_0}]},1).to({state:[{t:this.dress_0}]},2).to({state:[{t:this.jacket_0}]},2).to({state:[{t:this.shoes_0}]},1).to({state:[{t:this.accessory_0}]},1).wait(1));

	// options
	this.respirator_6 = new lib.respirator_6_4_mc();
	this.respirator_6.setTransform(125,105);

	this.respirator_5 = new lib.respirator_5_4_mc();
	this.respirator_5.setTransform(0,105);

	this.respirator_4 = new lib.respirator_4_4_mc();
	this.respirator_4.setTransform(-125,105);

	this.respirator_3 = new lib.respirator_3_4_mc();
	this.respirator_3.setTransform(125,-70);

	this.respirator_2 = new lib.respirator_2_4_mc();
	this.respirator_2.setTransform(0,-70);

	this.respirator_1 = new lib.respirator_1_4_mc();
	this.respirator_1.setTransform(-125,-70);

	this.top_6 = new lib.top_6_4_mc();
	this.top_6.setTransform(-150,-177);

	this.top_4 = new lib.top_4_4_mc();
	this.top_4.setTransform(150,-177);

	this.top_3 = new lib.top_3_4_mc();
	this.top_3.setTransform(50,-177);

	this.top_2 = new lib.top_2_4_mc();
	this.top_2.setTransform(-50,-177);

	this.bottom_5 = new lib.bottom_5_4_mc();
	this.bottom_5.setTransform(-50,-27);

	this.bottom_4 = new lib.bottom_4_4_mc();
	this.bottom_4.setTransform(150,-27);

	this.bottom_3 = new lib.bottom_3_4_mc();
	this.bottom_3.setTransform(50,-27);

	this.bottom_1 = new lib.bottom_1_4_mc();
	this.bottom_1.setTransform(-150,-27);

	this.top_1 = new lib.top_1_4_mc();
	this.top_1.setTransform(50,-177);

	this.top_8 = new lib.top_8_4_mc();
	this.top_8.setTransform(-50,-177);

	this.top_7 = new lib.top_7_4_mc();
	this.top_7.setTransform(150,-177);

	this.top_5 = new lib.top_5_4_mc();
	this.top_5.setTransform(-150,-177);

	this.bottom_2 = new lib.bottom_2_4_mc();
	this.bottom_2.setTransform(-150.1,-6,1,1,0,0,0,-0.1,21);

	this.bottom_8 = new lib.bottom_8_4_mc();
	this.bottom_8.setTransform(50,-27);

	this.bottom_7 = new lib.bottom_7_4_mc();
	this.bottom_7.setTransform(150,-4.3,1,1,0,0,0,0,22.7);

	this.bottom_6 = new lib.bottom_6_4_mc();
	this.bottom_6.setTransform(-50,-27);

	this.dress_4 = new lib.dress_4_4_mc();
	this.dress_4.setTransform(150,-177);

	this.dress_3 = new lib.dress_3_4_mc();
	this.dress_3.setTransform(50,-177);

	this.dress_2 = new lib.dress_2_4_mc();
	this.dress_2.setTransform(-50,-177);

	this.dress_1 = new lib.dress_1_4_mc();
	this.dress_1.setTransform(-150,-177);

	this.dress_8 = new lib.dress_8_4_mc();
	this.dress_8.setTransform(150,-177);

	this.dress_7 = new lib.dress_7_4_mc();
	this.dress_7.setTransform(-50,-177);

	this.dress_6 = new lib.dress_6_4_mc();
	this.dress_6.setTransform(50,-177);

	this.dress_5 = new lib.dress_5_4_mc();
	this.dress_5.setTransform(-150,-177);

	this.jacket_8 = new lib.jacket_8_4_mc();
	this.jacket_8.setTransform(150,-177);

	this.jacket_3 = new lib.jacket_3_4_mc();
	this.jacket_3.setTransform(50,-177);

	this.jacket_5 = new lib.jacket_5_4_mc();
	this.jacket_5.setTransform(-50,-177);

	this.jacket_1 = new lib.jacket_1_4_mc();
	this.jacket_1.setTransform(-150,-177);

	this.jacket_4 = new lib.jacket_4_4_mc();
	this.jacket_4.setTransform(150,-27);

	this.jacket_6 = new lib.jacket_6_4_mc();
	this.jacket_6.setTransform(50,-27);

	this.jacket_2 = new lib.jacket_2_4_mc();
	this.jacket_2.setTransform(-50,-27);

	this.jacket_7 = new lib.jacket_7_4_mc();
	this.jacket_7.setTransform(-150,-27);

	this.shoes_6 = new lib.shoes_6_4_mc();
	this.shoes_6.setTransform(120,48.1);

	this.shoes_5 = new lib.shoes_5_4_mc();
	this.shoes_5.setTransform(0,42.9);

	this.shoes_4 = new lib.shoes_4_4_mc();
	this.shoes_4.setTransform(-120,48.1);

	this.shoes_3 = new lib.shoes_3_4_mc();
	this.shoes_3.setTransform(120,-72.6);

	this.shoes_2 = new lib.shoes_2_4_mc();
	this.shoes_2.setTransform(-120,-71.9);

	this.shoes_1 = new lib.shoes_1_4_mc();
	this.shoes_1.setTransform(0,-75.7);

	this.accessory_3 = new lib.accessory_3_4_mc();
	this.accessory_3.setTransform(0,60);

	this.accessory_2 = new lib.accessory_2_4_mc();
	this.accessory_2.setTransform(120,60);

	this.accessory_1 = new lib.accessory_1_4_mc();
	this.accessory_1.setTransform(-120,60);

	this.accessory_6 = new lib.accessory_6_4_mc();
	this.accessory_6.setTransform(120,-138);

	this.accessory_5 = new lib.accessory_5_4_mc();
	this.accessory_5.setTransform(0,-138);

	this.accessory_4 = new lib.accessory_4_4_mc();
	this.accessory_4.setTransform(-120,-30.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.respirator_1},{t:this.respirator_2},{t:this.respirator_3},{t:this.respirator_4},{t:this.respirator_5},{t:this.respirator_6}]}).to({state:[{t:this.bottom_1},{t:this.bottom_3},{t:this.bottom_4},{t:this.bottom_5},{t:this.top_2},{t:this.top_3},{t:this.top_4},{t:this.top_6}]},1).to({state:[{t:this.bottom_6},{t:this.bottom_7},{t:this.bottom_8},{t:this.bottom_2},{t:this.top_5},{t:this.top_7},{t:this.top_8},{t:this.top_1}]},1).to({state:[{t:this.dress_1},{t:this.dress_2},{t:this.dress_3},{t:this.dress_4}]},1).to({state:[{t:this.dress_5},{t:this.dress_6},{t:this.dress_7},{t:this.dress_8}]},1).to({state:[{t:this.jacket_7},{t:this.jacket_2},{t:this.jacket_6},{t:this.jacket_4},{t:this.jacket_1},{t:this.jacket_5},{t:this.jacket_3},{t:this.jacket_8}]},1).to({state:[{t:this.shoes_1},{t:this.shoes_2},{t:this.shoes_3},{t:this.shoes_4},{t:this.shoes_5},{t:this.shoes_6}]},1).to({state:[{t:this.accessory_4},{t:this.accessory_5},{t:this.accessory_6},{t:this.accessory_1},{t:this.accessory_2},{t:this.accessory_3}]},1).wait(1));

	// decor
	this.instance = new lib.shelf_mc();

	this.instance_1 = new lib.pipe_mc();
	this.instance_1.setTransform(0,-20);

	this.instance_2 = new lib.pipe_mc();
	this.instance_2.setTransform(0,-170);

	this.instance_3 = new lib.shelf_mc();
	this.instance_3.setTransform(0,-50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{y:0}}]}).to({state:[{t:this.instance_2},{t:this.instance_1,p:{y:-20}}]},1).to({state:[{t:this.instance_2},{t:this.instance_1,p:{y:-20}}]},1).to({state:[{t:this.instance_1,p:{y:-170}}]},1).to({state:[{t:this.instance_1,p:{y:-170}}]},1).to({state:[{t:this.instance_2},{t:this.instance_1,p:{y:-20}}]},1).to({state:[{t:this.instance_3,p:{y:-50}},{t:this.instance,p:{y:70}}]},1).to({state:[{t:this.instance_3,p:{y:-40}},{t:this.instance,p:{y:110}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-231,-145,439,325);
p.frameBounds = [rect, new cjs.Rectangle(-231,-181.4,471.1,418), new cjs.Rectangle(-231,-182.4,478.5,415.9), new cjs.Rectangle(-231,-190,433.4,333.9), new cjs.Rectangle(-231,-190,465.8,258.4), new cjs.Rectangle(-231,-190,471.7,453.3), new cjs.Rectangle(-231,-140,439,238.1), new cjs.Rectangle(-231,-151.5,439,271.6)];


(lib.closet3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.respirator_0 = new lib.respirator_0_mc();
	this.respirator_0.setTransform(-211,-90);

	this.bottom_0 = new lib.bottom_0_mc();
	this.bottom_0.setTransform(-211,-20);

	this.dress_0 = new lib.dress_0_mc();
	this.dress_0.setTransform(-211,-170);

	this.jacket_0 = new lib.jacket_0_mc();
	this.jacket_0.setTransform(-211,-170);

	this.shoes_0 = new lib.shoes_0_mc();
	this.shoes_0.setTransform(-211,-120);

	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(-211,-110);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.respirator_0}]}).to({state:[{t:this.bottom_0}]},1).to({state:[{t:this.dress_0}]},2).to({state:[{t:this.jacket_0}]},2).to({state:[{t:this.shoes_0}]},1).to({state:[{t:this.accessory_0}]},1).wait(1));

	// options
	this.respirator_6 = new lib.respirator_6_3_mc();
	this.respirator_6.setTransform(125,104);

	this.respirator_5 = new lib.respirator_5_3_mc();
	this.respirator_5.setTransform(0,104);

	this.respirator_4 = new lib.respirator_4_3_mc();
	this.respirator_4.setTransform(-125,104);

	this.respirator_3 = new lib.respirator_3_3_mc();
	this.respirator_3.setTransform(125,-71);

	this.respirator_2 = new lib.respirator_2_3_mc();
	this.respirator_2.setTransform(0,-71);

	this.respirator_1 = new lib.respirator_1_3_mc();
	this.respirator_1.setTransform(-125,-71);

	this.top_7 = new lib.top_7_3_mc();
	this.top_7.setTransform(-150,-177);

	this.top_2 = new lib.top_2_3_mc();
	this.top_2.setTransform(50,-177);

	this.top_3 = new lib.top_3_3_mc();
	this.top_3.setTransform(-50,-177);

	this.top_4 = new lib.top_4_3_mc();
	this.top_4.setTransform(150,-177);

	this.bottom_7 = new lib.bottom_7_3_mc();
	this.bottom_7.setTransform(-150,-27);

	this.bottom_3 = new lib.bottom_3_3_mc();
	this.bottom_3.setTransform(-50,-27);

	this.bottom_4 = new lib.bottom_4_3_mc();
	this.bottom_4.setTransform(50,-27);

	this.bottom_2 = new lib.bottom_2_3_mc();
	this.bottom_2.setTransform(150,-27);

	this.top_1 = new lib.top_1_3_mc();
	this.top_1.setTransform(50,-177);

	this.top_8 = new lib.top_8_3_mc();
	this.top_8.setTransform(150,-177);

	this.top_6 = new lib.top_6_3_mc();
	this.top_6.setTransform(-50,-177);

	this.top_5 = new lib.top_5_3_mc();
	this.top_5.setTransform(-150,-177);

	this.bottom_1 = new lib.bottom_1_3_mc();
	this.bottom_1.setTransform(50,-27);

	this.bottom_8 = new lib.bottom_8_3_mc();
	this.bottom_8.setTransform(150,-27);

	this.bottom_6 = new lib.bottom_6_3_mc();
	this.bottom_6.setTransform(-50,-27);

	this.bottom_5 = new lib.bottom_5_3_mc();
	this.bottom_5.setTransform(-150,-27);

	this.dress_1 = new lib.dress_1_3_mc();
	this.dress_1.setTransform(50,-177);

	this.dress_4 = new lib.dress_4_3_mc();
	this.dress_4.setTransform(150,-177);

	this.dress_3 = new lib.dress_3_3_mc();
	this.dress_3.setTransform(-150,-177);

	this.dress_2 = new lib.dress_2_3_mc();
	this.dress_2.setTransform(-50,-177);

	this.dress_8 = new lib.dress_8_3_mc();
	this.dress_8.setTransform(150,-177);

	this.dress_7 = new lib.dress_7_3_mc();
	this.dress_7.setTransform(50,-177);

	this.dress_6 = new lib.dress_6_3_mc();
	this.dress_6.setTransform(-50,-177);

	this.dress_5 = new lib.dress_5_3_mc();
	this.dress_5.setTransform(-150,-177);

	this.jacket_5 = new lib.jacket_5_3_mc();
	this.jacket_5.setTransform(-150,-27);

	this.jacket_6 = new lib.jacket_6_3_mc();
	this.jacket_6.setTransform(-50,-27);

	this.jacket_1 = new lib.jacket_1_3_mc();
	this.jacket_1.setTransform(50,-27);

	this.jacket_8 = new lib.jacket_8_3_mc();
	this.jacket_8.setTransform(150,-27);

	this.jacket_7 = new lib.jacket_7_3_mc();
	this.jacket_7.setTransform(-150,-177);

	this.jacket_4 = new lib.jacket_4_3_mc();
	this.jacket_4.setTransform(150,-177);

	this.jacket_3 = new lib.jacket_3_3_mc();
	this.jacket_3.setTransform(-50,-177);

	this.jacket_2 = new lib.jacket_2_3_mc();
	this.jacket_2.setTransform(50,-177);

	this.shoes_6 = new lib.shoes_6_3_mc();
	this.shoes_6.setTransform(0,42.8);

	this.shoes_5 = new lib.shoes_5_3_mc();
	this.shoes_5.setTransform(120,47);

	this.shoes_4 = new lib.shoes_4_3_mc();
	this.shoes_4.setTransform(-120,47.2);

	this.shoes_3 = new lib.shoes_3_3_mc();
	this.shoes_3.setTransform(120,-76.3);

	this.shoes_2 = new lib.shoes_2_3_mc();
	this.shoes_2.setTransform(-120,-80.9);

	this.shoes_1 = new lib.shoes_1_3_mc();
	this.shoes_1.setTransform(0,-81.1);

	this.accessory_4 = new lib.accessory_4_3_mc();
	this.accessory_4.setTransform(125,-156.7);

	this.accessory_2 = new lib.accessory_2_3_mc();
	this.accessory_2.setTransform(-125,-155.7);

	this.accessory_1 = new lib.accessory_1_3_mc();
	this.accessory_1.setTransform(0,-155.7);

	this.accessory_6 = new lib.accessory_6_3_mc();
	this.accessory_6.setTransform(125,-5);

	this.accessory_5 = new lib.accessory_5_3_mc();
	this.accessory_5.setTransform(0,-5);

	this.accessory_3 = new lib.accessory_3_3_mc();
	this.accessory_3.setTransform(-125,-5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.respirator_1},{t:this.respirator_2},{t:this.respirator_3},{t:this.respirator_4},{t:this.respirator_5},{t:this.respirator_6}]}).to({state:[{t:this.bottom_2},{t:this.bottom_4},{t:this.bottom_3},{t:this.bottom_7},{t:this.top_4},{t:this.top_3},{t:this.top_2},{t:this.top_7}]},1).to({state:[{t:this.bottom_5},{t:this.bottom_6},{t:this.bottom_8},{t:this.bottom_1},{t:this.top_5},{t:this.top_6},{t:this.top_8},{t:this.top_1}]},1).to({state:[{t:this.dress_2},{t:this.dress_3},{t:this.dress_4},{t:this.dress_1}]},1).to({state:[{t:this.dress_5},{t:this.dress_6},{t:this.dress_7},{t:this.dress_8}]},1).to({state:[{t:this.jacket_2},{t:this.jacket_3},{t:this.jacket_4},{t:this.jacket_7},{t:this.jacket_8},{t:this.jacket_1},{t:this.jacket_6},{t:this.jacket_5}]},1).to({state:[{t:this.shoes_1},{t:this.shoes_2},{t:this.shoes_3},{t:this.shoes_4},{t:this.shoes_5},{t:this.shoes_6}]},1).to({state:[{t:this.accessory_3},{t:this.accessory_5},{t:this.accessory_6},{t:this.accessory_1},{t:this.accessory_2},{t:this.accessory_4}]},1).wait(1));

	// decor
	this.instance = new lib.shelf_mc();

	this.instance_1 = new lib.pipe_mc();
	this.instance_1.setTransform(0,-20);

	this.instance_2 = new lib.pipe_mc();
	this.instance_2.setTransform(0,-170);

	this.instance_3 = new lib.shelf_mc();
	this.instance_3.setTransform(0,-50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{y:0}}]}).to({state:[{t:this.instance_2},{t:this.instance_1,p:{y:-20}}]},1).to({state:[{t:this.instance_2},{t:this.instance_1,p:{y:-20}}]},1).to({state:[{t:this.instance_1,p:{y:-170}}]},1).to({state:[{t:this.instance_1,p:{y:-170}}]},1).to({state:[{t:this.instance_2},{t:this.instance_1,p:{y:-20}}]},1).to({state:[{t:this.instance_3,p:{y:-50}},{t:this.instance,p:{y:70}}]},1).to({state:[{t:this.instance_3,p:{y:-40}},{t:this.instance,p:{y:110}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-231,-146,439,325);
p.frameBounds = [rect, new cjs.Rectangle(-231,-183.8,436.2,411.6), new cjs.Rectangle(-231,-183.8,432.9,411.7), new cjs.Rectangle(-231,-190,435.3,322.1), new cjs.Rectangle(-231,-190,431.9,323.1), new cjs.Rectangle(-231,-190,449.4,456.4), new cjs.Rectangle(-231,-141.1,439,248.4), new cjs.Rectangle(-231,-160,439,279.1)];


(lib.closet2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.respirator_0 = new lib.respirator_0_mc();
	this.respirator_0.setTransform(-211,-90);

	this.bottom_0 = new lib.bottom_0_mc();
	this.bottom_0.setTransform(-211,-20);

	this.dress_0 = new lib.dress_0_mc();
	this.dress_0.setTransform(-211,-170);

	this.jacket_0 = new lib.jacket_0_mc();
	this.jacket_0.setTransform(-211,-170);

	this.shoes_0 = new lib.shoes_0_mc();
	this.shoes_0.setTransform(-211,-120);

	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(-211,-110);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.respirator_0}]}).to({state:[{t:this.bottom_0}]},1).to({state:[{t:this.dress_0}]},2).to({state:[{t:this.jacket_0}]},2).to({state:[{t:this.shoes_0}]},1).to({state:[{t:this.accessory_0}]},1).wait(1));

	// options
	this.respirator_6 = new lib.respirator_6_2_mc();
	this.respirator_6.setTransform(125,100);

	this.respirator_5 = new lib.respirator_5_2_mc();
	this.respirator_5.setTransform(0,100);

	this.respirator_4 = new lib.respirator_4_2_mc();
	this.respirator_4.setTransform(-125,100);

	this.respirator_3 = new lib.respirator_3_2_mc();
	this.respirator_3.setTransform(125,-75);

	this.respirator_2 = new lib.respirator_2_2_mc();
	this.respirator_2.setTransform(0,-75);

	this.respirator_1 = new lib.respirator_1_2_mc();
	this.respirator_1.setTransform(-125,-75);

	this.top_4 = new lib.top_4_2_mc();
	this.top_4.setTransform(150,-177);

	this.top_3 = new lib.top_3_2_mc();
	this.top_3.setTransform(50,-177);

	this.top_2 = new lib.top_2_2_mc();
	this.top_2.setTransform(-50,-177);

	this.top_1 = new lib.top_1_2_mc();
	this.top_1.setTransform(-150,-177);

	this.bottom_8 = new lib.bottom_8_2_mc();
	this.bottom_8.setTransform(-150,-27);

	this.bottom_4 = new lib.bottom_4_2_mc();
	this.bottom_4.setTransform(50,-27);

	this.bottom_3 = new lib.bottom_3_2_mc();
	this.bottom_3.setTransform(150,-27);

	this.bottom_1 = new lib.bottom_1_2_mc();
	this.bottom_1.setTransform(-50,-27);

	this.top_6 = new lib.top_6_2_mc();
	this.top_6.setTransform(-150,-177);

	this.top_5 = new lib.top_5_2_mc();
	this.top_5.setTransform(-50,-177);

	this.top_7 = new lib.top_7_2_mc();
	this.top_7.setTransform(50,-177);

	this.top_8 = new lib.top_8_2_mc();
	this.top_8.setTransform(150,-177);

	this.bottom_5 = new lib.bottom_5_2_mc();
	this.bottom_5.setTransform(-150,-27);

	this.bottom_6 = new lib.bottom_6_2_mc();
	this.bottom_6.setTransform(-50,-27);

	this.bottom_7 = new lib.bottom_7_2_mc();
	this.bottom_7.setTransform(50,-27);

	this.bottom_2 = new lib.bottom_2_2_mc();
	this.bottom_2.setTransform(150,-27);

	this.dress_4 = new lib.dress_4_2_mc();
	this.dress_4.setTransform(50,-177);

	this.dress_3 = new lib.dress_3_2_mc();
	this.dress_3.setTransform(150,-177);

	this.dress_2 = new lib.dress_2_2_mc();
	this.dress_2.setTransform(-50,-177);

	this.dress_1 = new lib.dress_1_2_mc();
	this.dress_1.setTransform(-150,-177);

	this.dress_5 = new lib.dress_5_2_mc();
	this.dress_5.setTransform(-150,-177);

	this.dress_8 = new lib.dress_8_2_mc();
	this.dress_8.setTransform(50,-177);

	this.dress_7 = new lib.dress_7_2_mc();
	this.dress_7.setTransform(150,-177);

	this.dress_6 = new lib.dress_6_2_mc();
	this.dress_6.setTransform(-50,-177);

	this.jacket_8 = new lib.jacket_8_2_mc();
	this.jacket_8.setTransform(-150,-177);

	this.jacket_6 = new lib.jacket_6_2_mc();
	this.jacket_6.setTransform(-50,-177);

	this.jacket_3 = new lib.jacket_3_2_mc();
	this.jacket_3.setTransform(50,-177);

	this.jacket_1 = new lib.jacket_1_2_mc();
	this.jacket_1.setTransform(150,-177);

	this.jacket_5 = new lib.jacket_5_2_mc();
	this.jacket_5.setTransform(-150,-27);

	this.jacket_2 = new lib.jacket_2_2_mc();
	this.jacket_2.setTransform(-50,-27);

	this.jacket_4 = new lib.jacket_4_2_mc();
	this.jacket_4.setTransform(50,-27);

	this.jacket_7 = new lib.jacket_7_2_mc();
	this.jacket_7.setTransform(150,-27);

	this.shoes_6 = new lib.shoes_6_2_mc();
	this.shoes_6.setTransform(120,40.7);

	this.shoes_5 = new lib.shoes_5_2_mc();
	this.shoes_5.setTransform(-120,41.4);

	this.shoes_4 = new lib.shoes_4_2_mc();
	this.shoes_4.setTransform(0,34.3);

	this.shoes_3 = new lib.shoes_3_2_mc();
	this.shoes_3.setTransform(120,-88.5);

	this.shoes_2 = new lib.shoes_2_2_mc();
	this.shoes_2.setTransform(0,-83.1);

	this.shoes_1 = new lib.shoes_1_2_mc();
	this.shoes_1.setTransform(-120,-78.4);

	this.accessory_6 = new lib.accessory_6_2_mc();
	this.accessory_6.setTransform(120,-156);

	this.accessory_5 = new lib.accessory_5_2_mc();
	this.accessory_5.setTransform(0,51);

	this.accessory_4 = new lib.accessory_4_2_mc();
	this.accessory_4.setTransform(-120,51);

	this.accessory_3 = new lib.accessory_3_2_mc();
	this.accessory_3.setTransform(120,51);

	this.accessory_2 = new lib.accessory_2_2_mc();
	this.accessory_2.setTransform(-2.5,-90);

	this.accessory_1 = new lib.accessory_1_2_mc();
	this.accessory_1.setTransform(-123,-44.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.respirator_1},{t:this.respirator_2},{t:this.respirator_3},{t:this.respirator_4},{t:this.respirator_5},{t:this.respirator_6}]}).to({state:[{t:this.bottom_1},{t:this.bottom_3},{t:this.bottom_4},{t:this.bottom_8},{t:this.top_1},{t:this.top_2},{t:this.top_3},{t:this.top_4}]},1).to({state:[{t:this.bottom_2},{t:this.bottom_7},{t:this.bottom_6},{t:this.bottom_5},{t:this.top_8},{t:this.top_7},{t:this.top_5},{t:this.top_6}]},1).to({state:[{t:this.dress_1},{t:this.dress_2},{t:this.dress_3},{t:this.dress_4}]},1).to({state:[{t:this.dress_6},{t:this.dress_7},{t:this.dress_8},{t:this.dress_5}]},1).to({state:[{t:this.jacket_7},{t:this.jacket_4},{t:this.jacket_2},{t:this.jacket_5},{t:this.jacket_1},{t:this.jacket_3},{t:this.jacket_6},{t:this.jacket_8}]},1).to({state:[{t:this.shoes_1},{t:this.shoes_2},{t:this.shoes_3},{t:this.shoes_4},{t:this.shoes_5},{t:this.shoes_6}]},1).to({state:[{t:this.accessory_1},{t:this.accessory_2},{t:this.accessory_3},{t:this.accessory_4},{t:this.accessory_5},{t:this.accessory_6}]},1).wait(1));

	// decor
	this.instance = new lib.shelf_mc();

	this.instance_1 = new lib.pipe_mc();
	this.instance_1.setTransform(0,-20);

	this.instance_2 = new lib.pipe_mc();
	this.instance_2.setTransform(0,-170);

	this.instance_3 = new lib.shelf_mc();
	this.instance_3.setTransform(0,-50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{y:0}}]}).to({state:[{t:this.instance_2},{t:this.instance_1,p:{y:-20}}]},1).to({state:[{t:this.instance_2},{t:this.instance_1,p:{y:-20}}]},1).to({state:[{t:this.instance_1,p:{y:-170}}]},1).to({state:[{t:this.instance_1,p:{y:-170}}]},1).to({state:[{t:this.instance_2},{t:this.instance_1,p:{y:-20}}]},1).to({state:[{t:this.instance_3,p:{y:-50}},{t:this.instance,p:{y:70}}]},1).to({state:[{t:this.instance_3,p:{y:-40}},{t:this.instance,p:{y:110}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-231,-155,439,335);
p.frameBounds = [rect, new cjs.Rectangle(-231,-184.3,433.4,406.9), new cjs.Rectangle(-231,-182.9,431.4,412.5), new cjs.Rectangle(-231,-190,456.7,375.2), new cjs.Rectangle(-231,-190,459.8,311.9), new cjs.Rectangle(-231,-190,449.9,448.4), new cjs.Rectangle(-231,-143.5,439,239.9), new cjs.Rectangle(-231,-159.4,439,278.5)];


(lib.closet1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.respirator_0 = new lib.respirator_0_mc();
	this.respirator_0.setTransform(-211,-90);

	this.bottom_0 = new lib.bottom_0_mc();
	this.bottom_0.setTransform(-211,-20);

	this.dress_0 = new lib.dress_0_mc();
	this.dress_0.setTransform(-211,-170);

	this.jacket_0 = new lib.jacket_0_mc();
	this.jacket_0.setTransform(-211,-170);

	this.shoes_0 = new lib.shoes_0_mc();
	this.shoes_0.setTransform(-211,-120);

	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(-211,-110);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.respirator_0}]}).to({state:[{t:this.bottom_0}]},1).to({state:[{t:this.dress_0}]},2).to({state:[{t:this.jacket_0}]},2).to({state:[{t:this.shoes_0}]},1).to({state:[{t:this.accessory_0}]},1).wait(1));

	// options
	this.respirator_6 = new lib.respirator_6_1_mc();
	this.respirator_6.setTransform(135,105);

	this.respirator_5 = new lib.respirator_5_1_mc();
	this.respirator_5.setTransform(0,105);

	this.respirator_4 = new lib.respirator_4_1_mc();
	this.respirator_4.setTransform(-135,105);

	this.respirator_3 = new lib.respirator_3_1_mc();
	this.respirator_3.setTransform(135,-69);

	this.respirator_2 = new lib.respirator_2_1_mc();
	this.respirator_2.setTransform(0,-69);

	this.respirator_1 = new lib.respirator_1_1_mc();
	this.respirator_1.setTransform(-135,-69);

	this.top_3 = new lib.top_3_1_mc();
	this.top_3.setTransform(-50,-177);

	this.top_2 = new lib.top_2_1_mc();
	this.top_2.setTransform(-150,-177);

	this.top_1 = new lib.top_1_1_mc();
	this.top_1.setTransform(50,-177);

	this.bottom_4 = new lib.bottom_4_1_mc();
	this.bottom_4.setTransform(50,-27);

	this.bottom_3 = new lib.bottom_3_1_mc();
	this.bottom_3.setTransform(-50,-27);

	this.bottom_2 = new lib.bottom_2_1_mc();
	this.bottom_2.setTransform(140,-27);

	this.bottom_1 = new lib.bottom_1_1_mc();
	this.bottom_1.setTransform(-140,-27);

	this.top_4 = new lib.top_4_1_mc();
	this.top_4.setTransform(150,-177);

	this.top_6 = new lib.top_6_1_mc();
	this.top_6.setTransform(-50,-177);

	this.top_5 = new lib.top_5_1_mc();
	this.top_5.setTransform(-150,-177);

	this.top_7 = new lib.top_7_1_mc();
	this.top_7.setTransform(50,-177);

	this.top_8 = new lib.top_8_1_mc();
	this.top_8.setTransform(150,-177);

	this.bottom_8 = new lib.bottom_8_1_mc();
	this.bottom_8.setTransform(150,-27);

	this.bottom_7 = new lib.bottom_7_1_mc();
	this.bottom_7.setTransform(50,-27);

	this.bottom_6 = new lib.bottom_6_1_mc();
	this.bottom_6.setTransform(-50,-27);

	this.bottom_5 = new lib.bottom_5_1_mc();
	this.bottom_5.setTransform(-150,-27);

	this.dress_4 = new lib.dress_4_1_mc();
	this.dress_4.setTransform(150,-177);

	this.dress_3 = new lib.dress_3_1_mc();
	this.dress_3.setTransform(50,-177);

	this.dress_2 = new lib.dress_2_1_mc();
	this.dress_2.setTransform(-50,-177);

	this.dress_1 = new lib.dress_1_1_mc();
	this.dress_1.setTransform(-150,-177);

	this.dress_8 = new lib.dress_8_1_mc();
	this.dress_8.setTransform(-150,-177);

	this.dress_7 = new lib.dress_7_1_mc();
	this.dress_7.setTransform(-50,-177);

	this.dress_6 = new lib.dress_6_1_mc();
	this.dress_6.setTransform(50,-177);

	this.dress_5 = new lib.dress_5_1_mc();
	this.dress_5.setTransform(150,-177);

	this.jacket_2 = new lib.jacket_2_1_mc();
	this.jacket_2.setTransform(-40,-177);

	this.jacket_1 = new lib.jacket_1_1_mc();
	this.jacket_1.setTransform(-140,-177);

	this.jacket_5 = new lib.jacket_5_1_mc();
	this.jacket_5.setTransform(60,-177);

	this.jacket_6 = new lib.jacket_6_1_mc();
	this.jacket_6.setTransform(160,-177);

	this.jacket_3 = new lib.jacket_3_1_mc();
	this.jacket_3.setTransform(-140,-27);

	this.jacket_4 = new lib.jacket_4_1_mc();
	this.jacket_4.setTransform(-40,-27);

	this.jacket_7 = new lib.jacket_7_1_mc();
	this.jacket_7.setTransform(60,-27);

	this.jacket_8 = new lib.jacket_8_1_mc();
	this.jacket_8.setTransform(160,-27);

	this.shoes_6 = new lib.shoes_6_1_mc();
	this.shoes_6.setTransform(120,29.3);

	this.shoes_5 = new lib.shoes_5_1_mc();
	this.shoes_5.setTransform(0,27.3);

	this.shoes_4 = new lib.shoes_4_1_mc();
	this.shoes_4.setTransform(-120,29.6);

	this.shoes_3 = new lib.shoes_3_1_mc();
	this.shoes_3.setTransform(0,-91.3);

	this.shoes_2 = new lib.shoes_2_1_mc();
	this.shoes_2.setTransform(120,-85.2);

	this.shoes_1 = new lib.shoes_1_1_mc();
	this.shoes_1.setTransform(-120,-89.6);

	this.accessory_6 = new lib.accessory_6_1_mc();
	this.accessory_6.setTransform(-120,-157);

	this.accessory_5 = new lib.accessory_5_1_mc();
	this.accessory_5.setTransform(0,-157);

	this.accessory_4 = new lib.accessory_4_1_mc();
	this.accessory_4.setTransform(-120,-8);

	this.accessory_3 = new lib.accessory_3_1_mc();
	this.accessory_3.setTransform(120,-157);

	this.accessory_2 = new lib.accessory_2_1_mc();
	this.accessory_2.setTransform(0,-8);

	this.accessory_1 = new lib.accessory_1_1_mc();
	this.accessory_1.setTransform(120,-8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.respirator_1},{t:this.respirator_2},{t:this.respirator_3},{t:this.respirator_4},{t:this.respirator_5},{t:this.respirator_6}]}).to({state:[{t:this.top_4},{t:this.bottom_1},{t:this.bottom_2},{t:this.bottom_3},{t:this.bottom_4},{t:this.top_1},{t:this.top_2},{t:this.top_3}]},1).to({state:[{t:this.bottom_5},{t:this.bottom_6},{t:this.bottom_7},{t:this.bottom_8},{t:this.top_8},{t:this.top_7},{t:this.top_5},{t:this.top_6}]},1).to({state:[{t:this.dress_1},{t:this.dress_2},{t:this.dress_3},{t:this.dress_4}]},1).to({state:[{t:this.dress_5},{t:this.dress_6},{t:this.dress_7},{t:this.dress_8}]},1).to({state:[{t:this.jacket_8},{t:this.jacket_7},{t:this.jacket_4},{t:this.jacket_3},{t:this.jacket_6},{t:this.jacket_5},{t:this.jacket_1},{t:this.jacket_2}]},1).to({state:[{t:this.shoes_1},{t:this.shoes_2},{t:this.shoes_3},{t:this.shoes_4},{t:this.shoes_5},{t:this.shoes_6}]},1).to({state:[{t:this.accessory_1},{t:this.accessory_2},{t:this.accessory_3},{t:this.accessory_4},{t:this.accessory_5},{t:this.accessory_6}]},1).wait(1));

	// decor
	this.instance = new lib.shelf_mc();

	this.instance_1 = new lib.pipe_mc();
	this.instance_1.setTransform(0,-20);

	this.instance_2 = new lib.pipe_mc();
	this.instance_2.setTransform(0,-170);

	this.instance_3 = new lib.shelf_mc();
	this.instance_3.setTransform(0,-50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{y:0}}]}).to({state:[{t:this.instance_2},{t:this.instance_1,p:{y:-20}}]},1).to({state:[{t:this.instance_2},{t:this.instance_1,p:{y:-20}}]},1).to({state:[{t:this.instance_1,p:{y:-170}}]},1).to({state:[{t:this.instance_1,p:{y:-170}}]},1).to({state:[{t:this.instance_2},{t:this.instance_1,p:{y:-20}}]},1).to({state:[{t:this.instance_3,p:{y:-50}},{t:this.instance,p:{y:70}}]},1).to({state:[{t:this.instance_3,p:{y:-40}},{t:this.instance,p:{y:110}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-231,-140.3,439,315.4);
p.frameBounds = [rect, new cjs.Rectangle(-231,-183,430,399.5), new cjs.Rectangle(-231,-184,430.5,405.8), new cjs.Rectangle(-231,-190,430,332.5), new cjs.Rectangle(-231,-190,445.5,356.3), new cjs.Rectangle(-238.7,-190,450.4,425.1), new cjs.Rectangle(-231,-146.3,439,230.9), new cjs.Rectangle(-231,-172.5,439,418.2)];


(lib.bodyDressupPanel_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_4
	this.hero_4 = new lib.closet4();

	this.timeline.addTween(cjs.Tween.get(this.hero_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-231,-145,439,325);
p.frameBounds = [rect];


(lib.bodyDressupPanel_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_3
	this.hero_3 = new lib.closet3();

	this.timeline.addTween(cjs.Tween.get(this.hero_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-231,-146,439,325);
p.frameBounds = [rect];


(lib.bodyDressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_2
	this.hero_2 = new lib.closet2();

	this.timeline.addTween(cjs.Tween.get(this.hero_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-231,-155,439,335);
p.frameBounds = [rect];


(lib.bodyDressupPanel_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero
	this.hero_1 = new lib.closet1();

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-231,-140.3,439,315.4);
p.frameBounds = [rect];


(lib.CurtainScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.curtain_0_mc();
	this.body_mc.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-610,1200,1820);
p.frameBounds = [rect];


(lib.CopyrightScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// screen
	this.screen_mc = new lib.copyright_1_mc();
	this.screen_mc.setTransform(1000,600,1,1,0,0,0,600,300);

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.prev_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(0,0,0.909,0.909,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.next_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(0,0,0.909,0.909);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.next_2_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_2_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({scaleX:1.06,scaleY:1.06},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect, rect, rect, new cjs.Rectangle(-90,-90,180,180)];


(lib.logo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_2_mc();
	this.instance.setTransform(-82.9,0,0.553,0.553,0,0,0,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.58,scaleY:0.58,x:-86.8},0).wait(1).to({scaleX:0.55,scaleY:0.55,x:-82.9,alpha:0.801},0).wait(1).to({scaleX:0.58,scaleY:0.58,x:-86.8,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270.7,-140.3,375.8,280.6);
p.frameBounds = [rect, new cjs.Rectangle(-283.6,-146.9,393.6,293.9), new cjs.Rectangle(-270.7,-140.3,375.8,280.6), new cjs.Rectangle(-283.6,-146.9,393.6,293.9)];


(lib.RedirectScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.redirect_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.PreloaderScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.play_mc = new lib.preloader_13_mc();
	this.play_mc.setTransform(400,460);

	this.timeline.addTween(cjs.Tween.get(this.play_mc).wait(1));

	// indicator
	this.indicator_mc = new lib.preloader_8_mc();
	this.indicator_mc.setTransform(400,460);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// animation
	this.animation_mc = new lib.preloader_20_mc();
	this.animation_mc.setTransform(400,250);

	this.timeline.addTween(cjs.Tween.get(this.animation_mc).wait(1));

	// bg
	this.bg_mc = new lib.preloader_17_mc();
	this.bg_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.bg_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,601.4);
p.frameBounds = [rect];


(lib.WelcomeScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(750.1,45.1,0.667,0.667,0,0,0,0.1,0.1);

	this.moreGames_btn = new lib.more_games_2_btn();
	this.moreGames_btn.setTransform(220,510,0.824,0.824);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_2_btn(), 3);

	this.play_btn = new lib.play_btn();
	this.play_btn.setTransform(580,510,0.824,0.824);
	new cjs.ButtonHelper(this.play_btn, 0, 1, 2, false, new lib.play_btn(), 3);

	this.credits_btn = new lib.credits_btn();
	this.credits_btn.setTransform(400.2,510.1,0.667,0.666,-10,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.credits_btn, 0, 1, 2, false, new lib.credits_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,800);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(750,120.1,0.667,0.667,0,0,0,0,0.1);

	this.instruction_btn = new lib.instruction_btn();
	this.instruction_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.instruction_btn, 0, 1, 2, false, new lib.instruction_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instruction_btn},{t:this.fullScreen_mc},{t:this._moreGames_btn},{t:this.logo_btn},{t:this.credits_btn},{t:this.play_btn},{t:this.moreGames_btn},{t:this.sound_mc}]}).wait(1));

	// title
	this.instance = new lib.title_mc();
	this.instance.setTransform(400,350);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.instance_1 = new lib.shadow_decor_mc();
	this.instance_1.setTransform(400,500,1,1,0,0,0,600,100);
	this.instance_1.alpha = 0.5;
	this.instance_1.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// heroes
	this.instance_2 = new lib.heroes_0_mc();
	this.instance_2.setTransform(372.5,301.9,1,1,0,0,0,372.5,301.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// decor
	this.smoke_comp = new lib.smoke_1_mc();
	this.smoke_comp.setTransform(0,220);

	this.timeline.addTween(cjs.Tween.get(this.smoke_comp).wait(1));

	// bg
	this.instance_3 = new lib.background_3_img();
	this.instance_3.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-76.9,1200,966.9);
p.frameBounds = [rect];


(lib.photoContainer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_btn = new lib.logo_1_mc();
	this.logo_btn.setTransform(90.1,50.2,0.421,0.421,0,0,0,0.1,0.4);
	this.logo_btn.cache(-192,-92,384,184);

	this.timeline.addTween(cjs.Tween.get(this.logo_btn).wait(1));

	// heroes
	this.heroes_mc = new lib.heroes_mc();
	this.heroes_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.heroes_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,603.6);
p.frameBounds = [rect];


(lib.locations_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_64 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(64).call(this.frame_64).wait(1));

	// location_4
	this.location_4 = new lib.location_4_mc();
	this.location_4.setTransform(250,110,0.929,0.929);
	this.location_4.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_4).wait(49).to({regX:0.1,regY:0.1,scaleX:0.57,scaleY:0.57,x:250.1,y:110.1},0).to({regX:0,regY:0,scaleX:1.07,scaleY:1.07,x:250,y:110,alpha:1},10).to({scaleX:0.93,scaleY:0.93},5).wait(1));

	// location_3
	this.location_3 = new lib.location_3_mc();
	this.location_3.setTransform(130,-120,0.929,0.929);
	this.location_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_3).wait(39).to({regX:0.1,scaleX:0.57,scaleY:0.57,x:130.1},0).to({regY:0.1,scaleX:1.07,scaleY:1.07,y:-119.9,alpha:1},10).to({regX:0,regY:0,scaleX:0.93,scaleY:0.93,x:130,y:-120},5).wait(11));

	// location_2
	this.location_2 = new lib.location_2_mc();
	this.location_2.setTransform(-130,-120,0.929,0.929);
	this.location_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_2).wait(29).to({scaleX:0.57,scaleY:0.57},0).to({scaleX:1.07,scaleY:1.07,alpha:1},10).to({scaleX:0.93,scaleY:0.93},5).wait(21));

	// location_1
	this.location_1 = new lib.location_1_mc();
	this.location_1.setTransform(-250,110,0.929,0.929);
	this.location_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_1).wait(19).to({regY:0.1,scaleX:0.57,scaleY:0.57,y:110.1},0).to({regY:0,scaleX:1.07,scaleY:1.07,y:110,alpha:1},10).to({scaleX:0.93,scaleY:0.93},5).wait(31));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-380,-250,760,490);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-330,-250,710,490), new cjs.Rectangle(-336.9,-250,717,490), new cjs.Rectangle(-343.9,-250,724,490), new cjs.Rectangle(-350.9,-250,731,490), new cjs.Rectangle(-357.9,-250,738,490), new cjs.Rectangle(-364.9,-250,744.9,490), new cjs.Rectangle(-371.9,-250,751.9,490), new cjs.Rectangle(-378.9,-250,758.9,490), new cjs.Rectangle(-385.9,-250,765.9,496), new cjs.Rectangle(-392.9,-250,772.9,503), new cjs.Rectangle(-400,-250,780,510), new cjs.Rectangle(-395.9,-250,776,506.1), new cjs.Rectangle(-391.9,-250,772,502.1), new cjs.Rectangle(-387.9,-250,767.9,498.1), new cjs.Rectangle(-383.9,-250,763.9,494.1), rect=new cjs.Rectangle(-380,-250,760,490), rect, rect, new cjs.Rectangle(-380,-255.9,760,495.9), new cjs.Rectangle(-380,-262.9,760,502.9), new cjs.Rectangle(-380,-270,760,510), new cjs.Rectangle(-380,-265.9,760,506), new cjs.Rectangle(-380,-261.9,760,502), new cjs.Rectangle(-380,-257.9,760,498), new cjs.Rectangle(-380,-253.9,760,493.9), rect=new cjs.Rectangle(-380,-250,760,490), rect, rect, new cjs.Rectangle(-380,-255.9,760,495.9), new cjs.Rectangle(-380,-262.9,760,502.9), new cjs.Rectangle(-380,-270,710,510), new cjs.Rectangle(-380,-265.9,717,506), new cjs.Rectangle(-380,-261.9,724,502), new cjs.Rectangle(-380,-257.9,731,498), new cjs.Rectangle(-380,-253.9,738,493.9), new cjs.Rectangle(-380,-250,745,490), new cjs.Rectangle(-380,-250,751.9,490), new cjs.Rectangle(-380,-250,758.9,490), new cjs.Rectangle(-380,-250,765.9,496), new cjs.Rectangle(-380,-250,772.9,503), new cjs.Rectangle(-380,-250,780,510), new cjs.Rectangle(-380,-250,776,506.1), new cjs.Rectangle(-380,-250,772,502.1), new cjs.Rectangle(-380,-250,768,498.1), new cjs.Rectangle(-380,-250,764,494.1), new cjs.Rectangle(-380,-250,760,490)];


(lib.indicator_part_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.indicator_part_1_mc();
	this.indicator_mc.setTransform(-180,-16);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.instance = new lib.indicator_part_6_mc();
	this.instance.cache(-202,-32,404,64);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-68,400,98);
p.frameBounds = [rect];


(lib.dressupPanel_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_1 = new lib.set_1_mc();
	this.set_1.setTransform(0,-400);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(100,220);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(-100,220);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_1}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-231,-450,445,720);
p.frameBounds = [rect];


(lib.dressupPanel_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_1 = new lib.set_1_mc();
	this.set_1.setTransform(0,-400);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(100,220);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(-100,220);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_1}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-231,-450,445,720);
p.frameBounds = [rect];


(lib.dressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_1 = new lib.set_1_mc();
	this.set_1.setTransform(0,-400);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(100,220);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(-100,220);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_1}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-231,-450,445,720);
p.frameBounds = [rect];


(lib.dressupPanel_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_1 = new lib.set_1_mc();
	this.set_1.setTransform(0,-400);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(100,220);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(-100,220);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_1}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-231,-450,445,720);
p.frameBounds = [rect];


(lib.SelectionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(750.1,45.1,0.667,0.667,0,0,0,0.1,0.1);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(675,45.1,0.667,0.667,0,0,0,0,0.1);

	this.moreGames_btn = new lib.more_games_2_btn();
	this.moreGames_btn.setTransform(400,500,0.941,0.941);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_2_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700,0.923,0.922);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this._moreGames_btn},{t:this.logo_btn},{t:this.moreGames_btn},{t:this.fullScreen_mc},{t:this.sound_mc}]}).wait(1));

	// locations
	this.locations_mc = new lib.locations_mc();
	this.locations_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.locations_mc).wait(1));

	// decor
	this.instance = new lib.shadow_decor_mc();
	this.instance.setTransform(400,500,1,1,0,0,0,600,100);
	this.instance.alpha = 0.199;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.background_1_img();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-76.9,1200,859.9);
p.frameBounds = [rect];


(lib.ResultScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.photoflash_comp = new lib.photoflash_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.photoflash_comp).wait(1));

	// btn
	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(750.1,45.1,0.667,0.667,0,0,0,0.1,0.1);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(750,120.1,0.667,0.667,0,0,0,0,0.1);

	this.playAgain_btn = new lib.play_again_btn();
	this.playAgain_btn.setTransform(720.2,400.1,0.706,0.706,0,0,0,0.3,0.1);
	new cjs.ButtonHelper(this.playAgain_btn, 0, 1, 2, false, new lib.play_again_btn(), 3);

	this.moreGames_btn = new lib.more_games_2_btn();
	this.moreGames_btn.setTransform(90.1,470.2,0.706,0.706,0,0,0,0.1,0.3);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_2_btn(), 3);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(450,550);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(350,550);

	this.photo_btn = new lib.photo_btn();
	this.photo_btn.setTransform(720.1,520.1,0.706,0.706,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.photo_btn, 0, 1, 2, false, new lib.photo_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100.2,50.1,0.905,0.904,0,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.facebook_btn = new lib.facebook_btn();
	this.facebook_btn.setTransform(90,565,0.8,0.8);
	new cjs.ButtonHelper(this.facebook_btn, 0, 1, 2, false, new lib.facebook_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400.1,-99.9,0.808,0.807,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this._moreGames_btn},{t:this.facebook_btn},{t:this.logo_btn},{t:this.photo_btn},{t:this.prev_mc},{t:this.next_mc},{t:this.moreGames_btn},{t:this.playAgain_btn},{t:this.fullScreen_mc},{t:this.sound_mc}]}).wait(1));

	// freeGames
	this.freeGames_mc = new lib.free_games_mc();
	this.freeGames_mc.setTransform(300,620);

	this.timeline.addTween(cjs.Tween.get(this.freeGames_mc).wait(1));

	// banners
	this.banner_2_mc = new lib.banner_2_mc();
	this.banner_2_mc.setTransform(600,-300);

	this.banner_1_mc = new lib.banner_1_mc();
	this.banner_1_mc.setTransform(200,-300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.banner_1_mc},{t:this.banner_2_mc}]}).wait(1));

	// photoContainer
	this.photoContainer_mc = new lib.photoContainer_mc();
	this.photoContainer_mc.setTransform(0,-0.3,1,1,0,0,0,0,-0.3);

	this.timeline.addTween(cjs.Tween.get(this.photoContainer_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-490,1200,1181.5);
p.frameBounds = [rect];


(lib.quest_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(450,-60);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(350,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.hint_mc = new lib.hint_rub_0_mc();
	this.hint_mc.setTransform(400,-200);

	this.indicator_mc = new lib.indicator_part_4_mc();
	this.indicator_mc.setTransform(400,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_4_mc();
	this.dressupPanel_1_mc.setTransform(580,300);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_4 = new lib.ariel();
	this.hero_4.setTransform(235.8,323,0.676,0.676,0,0,0,50,522.3);

	this.timeline.addTween(cjs.Tween.get(this.hero_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(128.7,-261.3,665.3,864.7);
p.frameBounds = [rect];


(lib.quest_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(450,-60);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(350,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.hint_mc = new lib.hint_rub_0_mc();
	this.hint_mc.setTransform(400,-200);

	this.indicator_mc = new lib.indicator_part_4_mc();
	this.indicator_mc.setTransform(400,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_3_mc();
	this.dressupPanel_1_mc.setTransform(580,300);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_3 = new lib.tiana();
	this.hero_3.setTransform(212.4,303.4,0.727,0.727,0,0,0,41.8,429.7);

	this.timeline.addTween(cjs.Tween.get(this.hero_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(81.8,-261.3,712.2,856.2);
p.frameBounds = [rect];


(lib.quest_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(450,-60);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(350,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.hint_mc = new lib.hint_rub_0_mc();
	this.hint_mc.setTransform(400,-200);

	this.indicator_mc = new lib.indicator_part_4_mc();
	this.indicator_mc.setTransform(400,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_2_mc();
	this.dressupPanel_1_mc.setTransform(580,300);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_2 = new lib.elsa();
	this.hero_2.setTransform(262.3,318.6,0.676,0.676,0,0,0,62.5,549.9);

	this.timeline.addTween(cjs.Tween.get(this.hero_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(130.8,-261.3,663.3,868.9);
p.frameBounds = [rect];


(lib.quest_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(450,-60);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(350,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.hint_mc = new lib.hint_rub_0_mc();
	this.hint_mc.setTransform(400,-200);

	this.indicator_mc = new lib.indicator_part_4_mc();
	this.indicator_mc.setTransform(400,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_1_mc();
	this.dressupPanel_1_mc.setTransform(580,300);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_1 = new lib.mulan();
	this.hero_1.setTransform(182,318.1,0.545,0.545,0,0,0,40.4,477.3);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(88.3,-261.3,705.8,860.2);
p.frameBounds = [rect];


(lib.LocationScreen_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(750.1,45.1,0.667,0.667,0,0,0,0.1,0.1);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(675,45.1,0.667,0.667,0,0,0,0,0.1);

	this.next_btn = new lib.next_2_btn();
	this.next_btn.setTransform(580.1,520.1,0.588,0.588,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_2_btn(), 3);

	this.moreGames_btn = new lib.more_games_2_btn();
	this.moreGames_btn.setTransform(80.1,520.1,0.882,0.882,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_2_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700,0.923,0.922);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this._moreGames_btn},{t:this.logo_btn},{t:this.moreGames_btn},{t:this.next_btn},{t:this.fullScreen_mc},{t:this.sound_mc}]}).wait(1));

	// body
	this.body_mc = new lib.quest_4_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1044.3);
p.frameBounds = [rect];


(lib.LocationScreen_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(750.1,45.1,0.667,0.667,0,0,0,0.1,0.1);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(675,45.1,0.667,0.667,0,0,0,0,0.1);

	this.next_btn = new lib.next_2_btn();
	this.next_btn.setTransform(580.1,520.1,0.588,0.588,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_2_btn(), 3);

	this.moreGames_btn = new lib.more_games_2_btn();
	this.moreGames_btn.setTransform(80.1,520.1,0.882,0.882,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_2_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700,0.923,0.922);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this._moreGames_btn},{t:this.logo_btn},{t:this.moreGames_btn},{t:this.next_btn},{t:this.fullScreen_mc},{t:this.sound_mc}]}).wait(1));

	// body
	this.body_mc = new lib.quest_3_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1044.3);
p.frameBounds = [rect];


(lib.LocationScreen_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(750.1,45.1,0.667,0.667,0,0,0,0.1,0.1);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(675,45.1,0.667,0.667,0,0,0,0,0.1);

	this.next_btn = new lib.next_2_btn();
	this.next_btn.setTransform(580.1,520.1,0.588,0.588,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_2_btn(), 3);

	this.moreGames_btn = new lib.more_games_2_btn();
	this.moreGames_btn.setTransform(80.1,520.1,0.882,0.882,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_2_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700,0.923,0.922);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this._moreGames_btn},{t:this.logo_btn},{t:this.moreGames_btn},{t:this.next_btn},{t:this.fullScreen_mc},{t:this.sound_mc}]}).wait(1));

	// body
	this.body_mc = new lib.quest_2_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1044.3);
p.frameBounds = [rect];


(lib.LocationScreen_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(750.1,45.1,0.667,0.667,0,0,0,0.1,0.1);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(675,45.1,0.667,0.667,0,0,0,0,0.1);

	this.next_btn = new lib.next_2_btn();
	this.next_btn.setTransform(580.1,520.1,0.588,0.588,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_2_btn(), 3);

	this.moreGames_btn = new lib.more_games_2_btn();
	this.moreGames_btn.setTransform(80.1,520.1,0.882,0.882,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_2_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700,0.923,0.922);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this._moreGames_btn},{t:this.logo_btn},{t:this.moreGames_btn},{t:this.next_btn},{t:this.fullScreen_mc},{t:this.sound_mc}]}).wait(1));

	// body
	this.body_mc = new lib.quest_1_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1044.3);
p.frameBounds = [rect];


(lib.storage_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(20));

	// storage
	this.text = new cjs.Text("storage", "32px 'Arial'", "#FF0000");
	this.text.lineHeight = 38;
	this.text.lineWidth = 123;
	this.text.setTransform(2,2);

	this.instance = new lib.PreloaderScreen();
	this.instance.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_1 = new lib.CopyrightScreen();
	this.instance_1.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_2 = new lib.WelcomeScreen();
	this.instance_2.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_3 = new lib.SelectionScreen();
	this.instance_3.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_4 = new lib.LocationScreen_1();

	this.instance_5 = new lib.LocationScreen_2();
	this.instance_5.setTransform(0,-0.3,1,1,0,0,0,0,-0.3);

	this.instance_6 = new lib.LocationScreen_3();

	this.instance_7 = new lib.LocationScreen_4();

	this.redirect_mc = new lib.RedirectScreen();

	this.instance_8 = new lib.ResultScreen();
	this.instance_8.setTransform(0,-0.3,1,1,0,0,0,0,-0.3);

	this.instance_9 = new lib.InstructionScreen();
	this.instance_9.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_10 = new lib.TrackMove();
	this.instance_10.setTransform(400,100);

	this.instance_11 = new lib.Cursor();
	this.instance_11.setTransform(300,100);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(200,100);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(100,100);

	this.instance_12 = new lib.CurtainScreen();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.redirect_mc}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.instance_11},{t:this.instance_10}]},1).to({state:[{t:this.instance_12}]},1).to({state:[]},1).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,127,39.8);
p.frameBounds = [rect, new cjs.Rectangle(-200,0,1200,601.4), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(-200,-76.9,1200,962), new cjs.Rectangle(-200,-76.9,1200,855.4), rect=new cjs.Rectangle(-200,-261.3,1200,1039.8), rect, rect, rect, new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(-200,-490,1200,1181.5), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(40,40,410,120), new cjs.Rectangle(-200,-610,1200,1820), rect=null, rect, rect, rect, rect, rect];


// stage content:
(lib.storage = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// storage
	this.instance = new lib.storage_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(400,300,127,39.8);
p.frameBounds = [rect];

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;