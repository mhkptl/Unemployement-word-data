
/**
 * @class Record
 *
 * @description A class that represents a single data point stroign the year, month, 
 * age group, and unemployment rate for one specific entry point
 *
 * @private {int} _year - The year of the data point
 * @private {int} _month - The month as a number
 * @private {string} _ageGroup - The age group category
 * @private {float} _rate - The unemployment rate as a decimal
 */
class Record {

    constructor(year, month, ageGroup, rate) {
       // stores value in private variables
        this._year = year;
        this._month = month;
        this._ageGroup = ageGroup;
        this._rate = rate;
    }

    // gets the year value
    get year() {
        return this._year;
    }
    // converts string to int
    set year(value) {
        this._year = int(value);
    }

    get month() {
        return this._month;
    }

    set month(value) {
        this._month = int(value);
    }

    get ageGroup() {
        return this._ageGroup;
    }

    set ageGroup(value) {
        this._ageGroup = value;
    }

    get rate() {
        return this._rate;
    }

    // converts string to float
    set rate(value) {
        this._rate = float(value);
    }

}