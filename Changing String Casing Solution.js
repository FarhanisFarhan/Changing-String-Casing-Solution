var name = prompt(" what is you name");

var FirstChar = name.slice(0,1);
FirstChar = FirstChar.toUpperCase();

var RestChar = name.slice (1,name.length);
RestChar = RestChar.toLowerCase();
var CapatilisedName = FirstChar + RestChar;


alert( "Hello " + CapatilisedName);