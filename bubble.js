/**
 * @class Bubble
 * 
 * @description A class that defines the properties and behaviour of a bubble 
 * representing unemployment data for one age group through size and vertical position
 * 
 * @private {float} _x - The x position of the bubble on the canvas
 * @private {float} _y - The y position of the bubble on the canvas
 * @private {float} _startY - The base y position where the bubble starts
 * @private {float} _size - The diameter of the bubble in pixles
 * @private {object} _colour - The rgb colour object
 * @private {string} _ageGroup - The age group category the bubble represents
 */

class Bubble {
    
    constructor(x, y, colour, ageGroup) {
      this._x = x;
      this._y = y;
      this._startY = y;
      this._colour = colour;
      this._ageGroup = ageGroup;
      this._size = 50;
    }

    // using getters so other code an read these private values
    get x(){
        return this._x;
    }
    get y() {
        return this._y;
    }
    get ageGroup(){
        return this._ageGroup;
    }

    /**
     * @name update
     * 
     * @function
     * 
     * @access public
     * 
     * @description Updates the bubble's size and position based on new rates using private methods to calculate
     * 
     * @param {float} rate  - The unemployment rate as a decimal
     */
    update(rate) {
        this._calculateSize(rate);
        this._calculateY(rate);
    }

    
    /**
     * @name _calculateSize
     *
     * @function
     * 
     * @access private
     *
     * @description A private method that calculates the bubble's diameter based on 
     * the unemployment rate and maps the rate range to a pixel size range
     * 
     * @param {float} rate - The unemployment rate as a decimal
     */
    _calculateSize(rate) {
        // map 0-40% --> 50-250 px
        this._size = map(rate, 0.026, 0.36, 30, 280);
    }
    
    /**
     * @name _calculateY
     *
     * @function
     * 
     * @access private
     *
     * @description A private method that calculates the bubble's vertical position 
     * based on the unemployment rate and causes the bubble to rise with higher rates by mapping
     * the rate to a vertical offset from the starting position
     * 
     * @param {float} rate - The unemployment rate as a decimal
     */
    _calculateY(rate) {
        let offset = map(rate, 0.026, .36, 0, -300);
        this._y = this._startY + offset;
    }

    /**
     * @name display
     *
     * @function
     * 
     * @access public
     *
     * @description Draws the bubble on the canvas with its current position, size, and color.
     */
    display() {
        fill(this._colour.r, this._colour.g, this._colour.b);
        noStroke();
        circle(this._x, this._y, this._size);
    }
  }
  



  