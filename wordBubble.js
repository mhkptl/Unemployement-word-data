
/**
 * @class WordBubble
 * @extends Bubble
 * @description A child class of Bubble that defines that adds functionality to fetch and display
 * definitions from wordnik API for a specific word
 * 
 * @public {string} word - The keyword used to fetch definitions
 * @public {array} definitions - An array of definitions from wordnik as strings
 * 
 * @method getWordnik() - fetches the definitions
 */

class WordBubble extends Bubble {
    constructor(x, y, colour, ageGroup, word){
        super(x, y, colour, ageGroup);
        this.word = word;
        this.definitions = ["loading..."];
        this.loading = true;
    }   
        
    getWordnik(){
        let url1 = "https://api.wordnik.com/v4/word.json/";
        //let word = "employment";
        let word = this.word;
        let defurl = "/definitions?limit=200&includeRelated=false&useCanonical=false&includeTags=false&api_key=9bln72in78cm6p4gezgm5z85r2kyzgr3d54gkdnbrb71jcjja"; 
        let definitionURL = url1 + word + defurl;
        
        loadJSON(definitionURL, (data) => {
            if (data && data.length > 0) {
                let definitionTexts = [];

                for (let i = 0; i < data.length; i++){
                    definitionTexts.push(data[i].text);
                }

                this.definitions = [definitionTexts[int(random(definitionTexts.length))]];
            }
            else{
                this.definitions = ["no definitions found"];
            }

            this.loading = false;
        });
    }

    display(){
        super.display();
        if(activeBubble === this){
            stroke(0);
            strokeWeight(4);
            noFill();
            circle(this.x, this.y, this._size + 8);
        }
    }
}