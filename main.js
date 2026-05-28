const colour = document.getElementById("colour");
const palette = document.getElementById("palette-section");

const output = document.getElementById("output");

colour.addEventListener("click", showPalette);

function showPalette() {
	palette.innerHTML = `
	<div class="palette" id="1">
		<div id="colour-square" style="background-color:#1d2021;"></div>
		<div id="colour-square" style="background-color:#cc241d;"></div>
		<div id="colour-square" style="background-color:#b16286;"></div>
		<div id="colour-square" style="background-color:#458588;"></div>
		
		<div id="colour-square" style="background-color:#928374;"></div>
		<div id="colour-square" style="background-color:#fb4934;"></div>
		<div id="colour-square" style="background-color:#d3869b;"></div>
		<div id="colour-square" style="background-color:#83a598;"></div>
		
		<div id="colour-square" style="background-color:#a89984;"></div>
		<div id="colour-square" style="background-color:#d79921;"></div>
		<div id="colour-square" style="background-color:#98971a;"></div>
		<div id="colour-square" style="background-color:#689d6a;"></div>
		
		<div id="colour-square" style="background-color:#ebdbb2;"></div>
		<div id="colour-square" style="background-color:#fabd2f;"></div>
		<div id="colour-square" style="background-color:#b8bb26;"></div>
		<div id="colour-square" style="background-color:#8ec07c;"></div>
	</div>
	`;
	const p1 = document.getElementById("1");
	p1.addEventListener("click", showP1);
}

function showP1() {
	output.innerHTML = `
<pre style="padding:25px;margin:25px;">
:root {
	--black: #1d2021;
	--darkGray: #928374;
	--lightGray: #a89984;
	--white: #ebdbb2;
	--darkRed: #cc241d;
	--darkPurple: #b16286;
	--darkBlue: #458588;
	--darkYellow: #d79921;
	--darkGreen: #98971a;
	--darkTeal: #689d6a;
	--lightRed: #fb4934;
	--lightPurple: #d3869b;
	--lightBlue: #83a598;
	--lightYellow: #fabd2f;
	--lightGreen: #b8bb26;
	--lightTeal: #8ec07c;
}
</pre>

`;
}
